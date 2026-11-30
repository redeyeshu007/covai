import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface ModernCreativePreloaderProps {
  onComplete?: () => void;
  minDuration?: number;
}

interface Streamline {
  baseY: number;
  speed: number;
  amplitude: number;
  frequency: number;
  phase: number;
  color: string;
  width: number;
}

export const ModernCreativePreloader: React.FC<ModernCreativePreloaderProps> = ({
  onComplete,
  minDuration = 2.6,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const descriptorRef = useRef<HTMLParagraphElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const [progressNum, setProgressNum] = useState<number>(0);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const timer = setTimeout(() => {
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.35,
            ease: 'power2.out',
            onComplete: () => {
              if (onComplete) onComplete();
            },
          });
        } else if (onComplete) {
          onComplete();
        }
      }, 700);
      return () => clearTimeout(timer);
    }

    // Canvas Aerodynamic Streamlines Simulation (Wind-Tunnel CFD Simulation)
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    let isCleanedUp = false;

    // Mouse coordinates for interactive airflow deflection
    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Initialize streamlines
    let streamlines: Streamline[] = [];

    function initStreamlines(_w: number, h: number) {
      streamlines = [];
      const count = Math.min(Math.floor(h / 24), 38);

      for (let i = 0; i < count; i++) {
        // Distribute lines with subtle concentration around the vertical center (wordmark)
        const normalized = (i + 0.5) / count;
        const curveBias = Math.pow(normalized - 0.5, 3) * 4 + 0.5;
        const baseY = curveBias * h;

        // Occasional industrial red accent strand (1 out of 10)
        const isAccent = i % 12 === 3;
        const isSecondary = i % 8 === 0;

        let color = 'rgba(148, 163, 184, 0.16)';
        if (isAccent) {
          color = 'rgba(215, 25, 32, 0.28)'; // Covai Industrial Red
        } else if (isSecondary) {
          color = 'rgba(71, 85, 105, 0.22)';
        }

        streamlines.push({
          baseY,
          speed: 0.0018 + Math.random() * 0.0022,
          amplitude: 12 + Math.random() * 18,
          frequency: 0.002 + Math.random() * 0.0025,
          phase: Math.random() * Math.PI * 2,
          color,
          width: isAccent ? 1.5 : 0.85 + Math.random() * 0.75,
        });
      }
    }

    function resizeCanvas() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx!.scale(dpr, dpr);
      initStreamlines(w, h);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Streamline velocity multiplier driven by GSAP
    const flowControl = {
      speedFactor: 1.0,
      convergence: 0.0,
      dispersion: 0.0,
      opacity: 1.0,
    };

    let time = 0;

    function renderStreamlines() {
      if (isCleanedUp || !ctx) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const centerY = h * 0.46;

      // Soft mouse smoothing
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      ctx.clearRect(0, 0, w, h);
      time += 0.016 * flowControl.speedFactor;

      ctx.save();
      ctx.globalAlpha = flowControl.opacity;

      for (let i = 0; i < streamlines.length; i++) {
        const line = streamlines[i];
        ctx.beginPath();
        ctx.strokeStyle = line.color;
        ctx.lineWidth = line.width;
        ctx.lineCap = 'round';

        // Calculate flow points across screen width
        const steps = 36;
        for (let j = 0; j <= steps; j++) {
          const x = (j / steps) * w;

          // Wave dynamic
          const wave =
            Math.sin(x * line.frequency + line.phase + time * 3.5) *
            line.amplitude *
            (1.0 - flowControl.convergence * 0.6);

          // Convergence toward center wordmark
          const centerDistX = Math.abs(x - w * 0.5) / (w * 0.5);
          const convergencePull = (1.0 - Math.min(1.0, centerDistX)) * flowControl.convergence;
          const targetY = line.baseY + (centerY - line.baseY) * convergencePull * 0.55;

          // Mouse aerodynamic repulsion/deflection
          const dx = x - mouse.x;
          const dy = targetY - mouse.y;
          const distSq = dx * dx + dy * dy;
          const deflectRadius = 180 * 180;
          let mouseDeflection = 0;
          if (distSq < deflectRadius && distSq > 1) {
            const force = (1.0 - Math.sqrt(distSq) / 180) * 32;
            mouseDeflection = (dy > 0 ? 1 : -1) * force;
          }

          // Outward dispersion on exit
          const dispersionShift = (line.baseY - centerY) * flowControl.dispersion * 2.2;

          const y = targetY + wave + mouseDeflection + dispersionShift;

          if (j === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }

      ctx.restore();
      animFrameId = requestAnimationFrame(renderStreamlines);
    }

    animFrameId = requestAnimationFrame(renderStreamlines);

    // GSAP Kinetic Animation Sequence
    const animTracker = { progress: 0 };

    const ctxGsap = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Exit Transition: Reveal underlying website
          if (containerRef.current) {
            gsap.to(containerRef.current, {
              opacity: 0,
              scale: 1.015,
              duration: 0.45,
              ease: 'power2.inOut',
              onComplete: () => {
                if (onComplete) onComplete();
              },
            });
          } else if (onComplete) {
            onComplete();
          }
        },
      });

      // Split wordmark letters for kinetic stagger
      const letters = wordmarkRef.current?.querySelectorAll('.kinetic-letter');

      // Initial states
      if (letters) {
        gsap.set(letters, {
          opacity: 0,
          y: 28,
          scale: 0.94,
          filter: 'blur(6px)',
        });
      }

      gsap.set(sheenRef.current, {
        xPercent: -120,
        opacity: 0,
      });

      gsap.set(descriptorRef.current, {
        opacity: 0,
        y: 8,
      });

      tl
        // 1. Aerodynamic Calibration & Counter start (0 -> 1.2s)
        .to(
          animTracker,
          {
            progress: 100,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: () => {
              setProgressNum(Math.floor(animTracker.progress));
            },
          },
          0
        )
        // Flow lines accelerate slightly and converge into wordmark
        .to(
          flowControl,
          {
            speedFactor: 2.2,
            convergence: 0.8,
            duration: 1.2,
            ease: 'power2.inOut',
          },
          0.3
        )
        // 2. Kinetic Typography Reveal: COVAI letters stagger into position (0.7 -> 1.5s)
        .to(
          letters || [],
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
          },
          0.7
        )
        // 3. Precision Specular Sheen Sweep across COVAI (1.4 -> 1.9s)
        .to(
          sheenRef.current,
          {
            opacity: 1,
            duration: 0.1,
          },
          1.4
        )
        .to(
          sheenRef.current,
          {
            xPercent: 140,
            duration: 0.55,
            ease: 'power1.inOut',
          },
          1.4
        )
        .to(
          sheenRef.current,
          {
            opacity: 0,
            duration: 0.1,
          },
          1.88
        )
        // 4. Descriptor Reveal: AIR CONDITIONERS (1.8 -> 2.1s)
        .to(
          descriptorRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out',
          },
          1.8
        )
        // 5. Outward aerodynamic airflow dispersal (2.2 -> 2.5s)
        .to(
          flowControl,
          {
            speedFactor: 3.5,
            dispersion: 1.0,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.in',
          },
          2.15
        )
        // Hold final state until target duration
        .to({}, { duration: Math.max(0.1, minDuration - 2.4) });
    }, containerRef);

    return () => {
      isCleanedUp = true;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
      if (animFrameId) cancelAnimationFrame(animFrameId);
      ctxGsap.revert();
    };
  }, [minDuration, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white overflow-hidden select-none"
      style={{ backgroundColor: '#FFFFFF' }}
      aria-label="Covai Air Conditioners Loading"
      role="status"
    >
      {/* 1. Kinetic Wind-Tunnel Aerodynamic Streamline Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block w-full h-full pointer-events-none"
      />

      {/* 2. Top-Right Engineering Telemetry & Airflow Calibration HUD */}
      <div className="absolute top-6 sm:top-8 right-6 sm:right-10 flex items-center gap-3 text-[10px] sm:text-xs font-mono font-medium tracking-wider text-slate-400 select-none pointer-events-none">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-industrial-red animate-pulse" />
        <span className="hidden sm:inline uppercase text-slate-400">CFD AIRFLOW CALIBRATION</span>
        <span className="text-slate-700 font-semibold">
          [ <span ref={counterRef}>{String(progressNum).padStart(3, '0')}%</span> ]
        </span>
      </div>

      {/* 3. Central Brand Composition: COVAI & AIR CONDITIONERS */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4">
        {/* COVAI Wordmark with individual kinetic letter masking */}
        <div
          ref={wordmarkRef}
          className="relative overflow-hidden flex items-center justify-center cursor-default"
        >
          <h1
            className="flex items-center text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] font-black uppercase leading-none tracking-[0.12em] sm:tracking-[0.16em]"
            style={{
              fontFamily:
                '"Inter", "Montserrat", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              color: '#111827',
              textShadow: '0 4px 18px rgba(17, 24, 39, 0.08), 0 1px 3px rgba(17, 24, 39, 0.06)',
            }}
          >
            {['C', 'O', 'V', 'A', 'I'].map((char, index) => (
              <span
                key={index}
                className="kinetic-letter inline-block transform-gpu will-change-transform"
                style={{
                  /* Subtle modern metallic gradient fill on text */
                  background: 'linear-gradient(180deg, #111827 0%, #1F2937 60%, #374151 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {char}
              </span>
            ))}
          </h1>

          {/* Precision Specular Sheen Sweep Layer */}
          <div
            ref={sheenRef}
            className="absolute inset-0 pointer-events-none opacity-0"
            style={{
              background:
                'linear-gradient(108deg, transparent 20%, rgba(255, 255, 255, 0.85) 50%, transparent 80%)',
              mixBlendMode: 'overlay',
              filter: 'blur(2px)',
            }}
          />
        </div>

        {/* Descriptor: AIR CONDITIONERS directly underneath */}
        {/* Strictly: AIR CONDITIONERS, no lines, no dividers */}
        <p
          ref={descriptorRef}
          className="mt-3 sm:mt-4 md:mt-5 text-center font-semibold uppercase text-[10px] sm:text-xs md:text-sm tracking-[0.36em] sm:tracking-[0.44em] opacity-0 will-change-transform select-none"
          style={{
            fontFamily:
              '"Inter", "SF Pro Text", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            color: '#4B5563',
            letterSpacing: '0.4em',
          }}
        >
          AIR CONDITIONERS
        </p>
      </div>

      {/* 4. Bottom Engineering Coordinates & Status Tagline */}
      <div className="absolute bottom-6 sm:bottom-8 inset-x-0 flex items-center justify-between px-6 sm:px-10 text-[9px] sm:text-[10px] font-mono tracking-widest text-slate-400 uppercase pointer-events-none">
        <span className="hidden sm:inline">11.0168° N, 76.9558° E // COIMBATORE</span>
        <span className="mx-auto sm:mx-0">ENGINEERED CLIMATE SYSTEMS</span>
        <span className="hidden sm:inline">PRECISION HVAC // REV 2026</span>
      </div>
    </div>
  );
};

export default ModernCreativePreloader;
