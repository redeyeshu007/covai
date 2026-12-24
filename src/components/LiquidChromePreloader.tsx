import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LiquidChromePreloaderProps {
  onComplete?: () => void;
  minDuration?: number;
}

export const LiquidChromePreloader: React.FC<LiquidChromePreloaderProps> = ({
  onComplete,
  minDuration = 2.5,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const descriptorRef = useRef<HTMLDivElement>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [descriptorOffset, setDescriptorOffset] = useState<number>(56);

  useEffect(() => {
    // Respect prefers-reduced-motion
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

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Initialize WebGL context
    const gl =
      canvas.getContext('webgl', { antialias: true, alpha: false, depth: false }) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (!gl) {
      setUseFallback(true);
      return;
    }

    let animationFrameId: number;
    let timeline: gsap.core.Timeline | null = null;
    let isCleanedUp = false;

    // Vertex Shader
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = (a_position + 1.0) * 0.5;
        v_uv.y = 1.0 - v_uv.y;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader: Liquid Chrome Raymarched / Normal-Mapped PBR Shader
    const fsSource = `
      precision highp float;
      varying vec2 v_uv;

      uniform sampler2D u_textTex;
      uniform float u_time;
      uniform float u_progress;     // 0.0 (liquid) -> 1.0 (COVAI wordmark)
      uniform float u_liquidScale;  // 0.0 -> 1.0 initial appearance
      uniform float u_gleam;        // -1.0 -> 2.0 reflection sweep
      uniform vec2 u_resolution;
      uniform vec2 u_textScale;     // Normalized aspect scale for wordmark

      // Organic fluid metaball calculation
      float getLiquid(vec2 p, float t, float scale) {
        if (scale <= 0.0001) return 0.0;
        
        vec2 pScaled = p / scale;
        
        // Elongate horizontally as scale expands to match wordmark proportion
        pScaled.x *= mix(1.0, 0.55, smoothstep(0.3, 0.8, scale));
        
        // Primary central molten core
        float d0 = length(pScaled);
        
        // Fluid ripple satellite droplets creating organic mercury tension
        vec2 p1 = pScaled - vec2(sin(t * 2.4) * 0.26, cos(t * 2.0) * 0.11);
        float d1 = length(p1);
        
        vec2 p2 = pScaled - vec2(-cos(t * 1.8) * 0.38, sin(t * 2.6) * 0.13);
        float d2 = length(p2);
        
        vec2 p3 = pScaled - vec2(sin(t * 3.2) * 0.52, -cos(t * 2.2) * 0.09);
        float d3 = length(p3);

        vec2 p4 = pScaled - vec2(-sin(t * 2.9) * 0.58, cos(t * 1.6) * 0.08);
        float d4 = length(p4);

        // Exponential smooth minimum (metaball potential field)
        float k = 0.16;
        float field = exp(-d0 / k) + exp(-d1 / k) + exp(-d2 / k) + exp(-d3 / k) + exp(-d4 / k);
        return smoothstep(0.65, 1.45, field);
      }

      // Heightmap sampler (combining fluid dynamics and COVAI wordmark)
      float getHeight(vec2 uv) {
        vec2 center = vec2(0.5, 0.46);
        float aspect = u_resolution.x / u_resolution.y;
        vec2 p = (uv - center) * vec2(aspect, 1.0);

        // 1. Fluid mercury height
        float fluid = getLiquid(p, u_time, u_liquidScale);

        // 2. Wordmark text sample with fluid wave disturbance during morph
        vec2 textUV = (uv - center) / u_textScale + vec2(0.5, 0.46);
        
        float textH = 0.0;
        if (textUV.x >= 0.0 && textUV.x <= 1.0 && textUV.y >= 0.0 && textUV.y <= 1.0) {
          float waveAmp = (1.0 - u_progress) * 0.04;
          vec2 distortedUV = textUV + vec2(
            sin(textUV.y * 24.0 + u_time * 4.2) * waveAmp,
            cos(textUV.x * 20.0 + u_time * 3.6) * waveAmp * 0.7
          );
          
          vec4 sample = texture2D(u_textTex, clamp(distortedUV, 0.0, 1.0));
          float core = sample.r;
          float bevel = sample.g;
          textH = core * 0.78 + bevel * 0.22;
        }

        // Morph smoothly between liquid and sharp letters
        float h = mix(fluid, textH, u_progress);
        return clamp(h, 0.0, 1.0);
      }

      void main() {
        vec2 uv = v_uv;
        float h = getHeight(uv);

        // Background is pure white (#FFFFFF)
        vec3 bg = vec3(1.0, 1.0, 1.0);

        // Normal vector reconstruction from heightfield
        vec2 eps = vec2(1.5 / u_resolution.x, 1.5 / u_resolution.y);
        float hL = getHeight(uv - vec2(eps.x, 0.0));
        float hR = getHeight(uv + vec2(eps.x, 0.0));
        float hD = getHeight(uv - vec2(0.0, eps.y));
        float hU = getHeight(uv + vec2(0.0, eps.y));

        vec3 N = normalize(vec3((hL - hR) * 3.2, (hD - hU) * 3.2, 0.14));
        vec3 V = vec3(0.0, 0.0, 1.0);
        vec3 R = reflect(-V, N);

        // Liquid Chrome Studio Environment Reflections:
        // 1. Pure white key softbox reflection from above
        float topSoftbox = smoothstep(-0.25, 0.85, R.y);
        
        // 2. High-contrast sharp metallic horizon (signature mercury / liquid chrome contrast)
        float horizon = 1.0 - exp(-pow(R.y * 3.4, 2.0));
        
        // 3. Ambient studio rim fill & Fresnel
        float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.8);

        // Composite silver chrome base
        vec3 chrome = mix(vec3(0.16, 0.18, 0.22), vec3(0.96, 0.98, 1.0), topSoftbox);
        chrome = mix(chrome, vec3(0.06, 0.07, 0.09), (1.0 - horizon) * 0.82);
        chrome += vec3(0.88, 0.90, 0.94) * fresnel * 0.6;

        // 4. Subtle, restrained Covai navy/sky reflection (#0297DA) in selected specular rim areas
        vec3 redLightDir = normalize(vec3(0.72, -0.42, 0.55));
        float redSpecular = pow(max(0.0, dot(R, redLightDir)), 8.0);
        float redRim = pow(max(0.0, 1.0 - dot(N, V)), 4.0) * max(0.0, N.x * 0.7 - N.y * 0.45);
        vec3 redColor = vec3(0.008, 0.592, 0.855); // #0297DA
        vec3 redReflection = redColor * (redSpecular * 0.38 + redRim * 0.22);
        
        chrome += redReflection;

        // 5. Specular Gleam Sweep (Step 5)
        if (u_gleam > -0.8 && u_gleam < 1.8) {
          float gleamLine = abs((uv.x - 0.5) * 1.5 + (uv.y - 0.46) * 0.35 - (u_gleam - 0.5) * 1.8);
          float gleamIntensity = smoothstep(0.12, 0.0, gleamLine) * (0.65 + 0.35 * max(0.0, N.z));
          chrome += vec3(1.0, 1.0, 1.0) * gleamIntensity * 0.9;
        }

        // Subtle ambient contact shadow on pure white background
        float shadowSample = getHeight(uv - vec2(0.007, 0.015));
        float shadow = smoothstep(0.02, 0.65, shadowSample) * (1.0 - smoothstep(0.0, 0.1, h)) * 0.24;
        vec3 finalBg = mix(bg, vec3(0.80, 0.82, 0.85), shadow);

        // Anti-aliased boundary blending
        float alpha = smoothstep(0.015, 0.055, h);
        vec3 finalColor = mix(finalBg, chrome, alpha);

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    // Compile helper
    function compileShader(type: number, source: string): WebGLShader | null {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) {
      setUseFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setUseFallback(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setUseFallback(true);
      return;
    }

    gl.useProgram(program);

    // Full-screen quad geometry
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uTextTex = gl.getUniformLocation(program, 'u_textTex');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uProgress = gl.getUniformLocation(program, 'u_progress');
    const uLiquidScale = gl.getUniformLocation(program, 'u_liquidScale');
    const uGleam = gl.getUniformLocation(program, 'u_gleam');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uTextScale = gl.getUniformLocation(program, 'u_textScale');

    // Create high-res offscreen texture for COVAI wordmark heightmap
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d');
    const textTexture = gl.createTexture();

    function renderTextHeightmap() {
      if (!offCtx) return;
      const w = 2048;
      const h = 1024;
      offscreen.width = w;
      offscreen.height = h;

      offCtx.fillStyle = '#000000';
      offCtx.fillRect(0, 0, w, h);

      const text = 'COVAI';
      const fontSize = 230;

      // Outer bevel distance blur pass (Green channel)
      offCtx.save();
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.font = `900 ${fontSize}px "Montserrat", "Satoshi", "Segoe UI", system-ui, sans-serif`;
      offCtx.letterSpacing = '24px';
      offCtx.filter = 'blur(18px)';
      offCtx.fillStyle = '#00FF00';
      offCtx.fillText(text, w / 2, h * 0.46);
      offCtx.restore();

      // Sharp core mask pass (Red channel)
      offCtx.save();
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.font = `900 ${fontSize}px "Montserrat", "Satoshi", "Segoe UI", system-ui, sans-serif`;
      offCtx.letterSpacing = '24px';
      offCtx.fillStyle = '#FF0000';
      offCtx.fillText(text, w / 2, h * 0.46);
      offCtx.restore();

      // Upload to WebGL texture
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, textTexture);
      gl!.pixelStorei(gl!.UNPACK_FLIP_Y_WEBGL, 0);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, offscreen);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      gl!.uniform1i(uTextTex, 0);
    }

    renderTextHeightmap();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isCleanedUp) renderTextHeightmap();
      });
    }

    // Responsive sizing handler
    function resize() {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);

      // Responsive wordmark scaling:
      // Mobile (<640px): 82% of screen width
      // Tablet/Desktop: capped between 480px and 780px
      const targetWidthPx = Math.min(Math.max(width * 0.82, 280), 760);
      const targetHeightPx = targetWidthPx * 0.5; // 2:1 aspect ratio of offscreen canvas
      const scaleX = targetWidthPx / width;
      const scaleY = targetHeightPx / height;

      gl.uniform2f(uTextScale, scaleX, scaleY);

      // Calculate pixel offset for "AIR CONDITIONERS" directly below COVAI
      const textHalfHeight = (targetHeightPx * 0.22) / 2;
      const offset = textHalfHeight + (width < 640 ? 28 : 36);
      setDescriptorOffset(offset);
    }

    window.addEventListener('resize', resize);
    resize();

    // GSAP State object driving WebGL uniforms
    const animState = {
      progress: 0.0,
      liquidScale: 0.0,
      gleam: -1.0,
    };

    const startTime = performance.now();

    // GSAP Timeline Sequencing
    // STEP 1 (0–0.3s): Initial clean white screen, reflective droplet forms
    // STEP 2 (0.3–0.8s): Liquid formation into molten silver chrome
    // STEP 3 (0.8–1.7s): Morphing liquid chrome into sharp COVAI wordmark
    // STEP 4 (1.7–2.1s): Reveal AIR CONDITIONERS descriptor
    // STEP 5 (2.1–2.5s): Final brand hold & chrome reflection sweep
    // STEP 6 (2.5s+): Smooth exit fade-out
    timeline = gsap.timeline({
      onComplete: () => {
        // Exit transition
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

    timeline
      // Step 1: Droplet appearance (0.0 -> 0.3s)
      .to(animState, {
        liquidScale: 0.35,
        duration: 0.3,
        ease: 'power1.out',
      })
      // Step 2: Liquid formation & expansion (0.3 -> 0.8s)
      .to(animState, {
        liquidScale: 1.0,
        duration: 0.5,
        ease: 'power2.out',
      })
      // Step 3: Morphing into COVAI wordmark (0.8 -> 1.7s)
      .to(animState, {
        progress: 1.0,
        duration: 0.9,
        ease: 'power2.inOut',
      })
      // Step 4: Brand descriptor reveal (1.7 -> 2.1s)
      .to(
        descriptorRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power2.out',
        },
        1.7
      )
      // Step 5: Specular gleam sweep across chrome (2.1 -> 2.5s)
      .to(
        animState,
        {
          gleam: 1.5,
          duration: 0.4,
          ease: 'power1.inOut',
        },
        2.1
      )
      // Final hold until minimum duration
      .to({}, { duration: Math.max(0.05, minDuration - 2.5) });

    // Render loop
    function render(currentTime: number) {
      if (isCleanedUp || !gl) return;

      const elapsed = (currentTime - startTime) * 0.001;

      gl.useProgram(program);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uProgress, animState.progress);
      gl.uniform1f(uLiquidScale, animState.liquidScale);
      gl.uniform1f(uGleam, animState.gleam);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      animationFrameId = requestAnimationFrame(render);
    }

    animationFrameId = requestAnimationFrame(render);

    // Cleanup resources on unmount
    return () => {
      isCleanedUp = true;
      window.removeEventListener('resize', resize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (timeline) timeline.kill();

      if (gl) {
        if (textTexture) gl.deleteTexture(textTexture);
        if (positionBuffer) gl.deleteBuffer(positionBuffer);
        if (program) gl.deleteProgram(program);
        if (vs) gl.deleteShader(vs);
        if (fs) gl.deleteShader(fs);
      }
    };
  }, [minDuration, onComplete]);

  // Graceful CSS/SVG Fallback if WebGL is unavailable
  useEffect(() => {
    if (!useFallback) return;

    const tl = gsap.timeline({
      onComplete: () => {
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.4,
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

    tl.fromTo(
      '.fallback-liquid-blob',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' }
    )
      .to('.fallback-liquid-blob', {
        opacity: 0,
        scale: 1.1,
        duration: 0.5,
        ease: 'power2.in',
      })
      .fromTo(
        '.fallback-covai-text',
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.2'
      )
      .fromTo(
        descriptorRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        1.7
      );

    return () => {
      tl.kill();
    };
  }, [useFallback, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white select-none overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
      aria-label="Covai Air Conditioners Loading"
      role="status"
    >
      {!useFallback ? (
        <>
          <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

          {/* Crisp Brand Descriptor Overlay: AIR CONDITIONERS */}
          <div
            ref={descriptorRef}
            className="absolute z-10 text-center pointer-events-none opacity-0"
            style={{
              top: `calc(46% + ${descriptorOffset}px)`,
              transform: 'translateY(10px)',
            }}
          >
            <span
              className="block font-semibold uppercase tracking-[0.32em] sm:tracking-[0.38em] text-[10px] sm:text-xs md:text-sm text-[#2B2F38]"
              style={{
                fontFamily:
                  '"Satoshi", "Montserrat", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                letterSpacing: '0.36em',
                color: '#2B2F38',
              }}
            >
              AIR CONDITIONERS
            </span>
          </div>
        </>
      ) : (
        /* Fallback Viewport */
        <div className="relative flex flex-col items-center justify-center">
          <div
            className="fallback-liquid-blob w-24 h-24 rounded-full mb-4"
            style={{
              background:
                'radial-gradient(circle at 35% 35%, #FFFFFF 0%, #D8DCE3 40%, #8A92A0 75%, #4A505C 100%)',
              boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
            }}
          />
          <h1
            className="fallback-covai-text text-4xl sm:text-6xl font-black uppercase tracking-[0.08em]"
            style={{
              background:
                'linear-gradient(135deg, #FFFFFF 0%, #E6E9EF 20%, #A4ACB9 50%, #E6E9EF 80%, #6E7582 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.1))',
            }}
          >
            COVAI
          </h1>
          <div ref={descriptorRef} className="mt-3 opacity-0">
            <span
              className="block font-semibold uppercase tracking-[0.36em] text-xs text-[#2B2F38]"
              style={{ letterSpacing: '0.36em' }}
            >
              AIR CONDITIONERS
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiquidChromePreloader;
