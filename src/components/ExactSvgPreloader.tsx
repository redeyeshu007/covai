import React, { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';

interface ExactSvgPreloaderProps {
  onComplete?: () => void;
  autoExitDelay?: number;
}

function getRandom(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export const ExactSvgPreloader: React.FC<ExactSvgPreloaderProps> = ({
  onComplete,
  autoExitDelay = 3.6,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isExitingRef = useRef(false);

  const handleExit = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;

    if (containerRef.current) {
      containerRef.current.style.pointerEvents = 'none';
      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 1.01,
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });
    } else if (onComplete) {
      onComplete();
    }
  }, [onComplete]);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const timer = setTimeout(() => {
        handleExit();
      }, 700);
      return () => clearTimeout(timer);
    }

    const svg = svgRef.current;
    if (!svg) return;

    const elements = svg.querySelectorAll('polygon');

    // Initial scatter setup
    elements.forEach(el => {
      gsap.set(el, {
        x: `+=${getRandom(-400, 400)}`,
        y: `+=${getRandom(-400, 400)}`,
        rotation: `+=${getRandom(-540, 540)}`,
        scale: 0,
        opacity: 0,
        transformOrigin: '50% 50%',
      });
    });

    // Assemble once: once fully formed, it stays solid and never breaks apart
    const tl = gsap.timeline({
      onComplete: () => {
        // Once text is fully formed, keep it locked solid, then transition smoothly into website
        gsap.delayedCall(0.9, () => {
          handleExit();
        });
      },
    });

    tl.to(elements, {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.85,
      stagger: 0.003,
      ease: 'power4.easeInOut',
    });

    // Fallback safety exit timer
    const autoExitTimer = setTimeout(() => {
      handleExit();
    }, autoExitDelay * 1000);

    return () => {
      clearTimeout(autoExitTimer);
      tl.kill();
      gsap.killTweensOf(handleExit);
    };
  }, [autoExitDelay, handleExit]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none cursor-default"
      style={{ backgroundColor: '#D71920' }}
      onClick={handleExit}
      aria-label="Loading animation"
      role="status"
    >
      <figure
        className="flex items-center justify-center w-screen h-screen m-0 p-0"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          width: '100vw',
        }}
      >
        <svg
          ref={svgRef}
          x="0px"
          y="0px"
          viewBox="226 16 556 180"
          xmlSpace="preserve"
          overflow="visible"
          className="w-[88vw] max-w-[1350px] max-h-[75vh]"
          style={{
            width: '88vw',
            maxWidth: '1350px',
            maxHeight: '75vh',
          }}
        >
          <g
            style={{
              fill: '#FFFFFF',
              stroke: '#FFFFFF',
              strokeWidth: '0.65px',
              strokeLinejoin: 'round',
            }}
          >
            <polygon points="302.7,119.9 296.1,119.6 289.9,118.5 " />
            <polygon points="302.7,119.9 289.9,118.5 284,116.7 " />
            <polygon points="302.7,119.9 284,116.7 278.5,114.3 " />
            <polygon points="302.7,119.9 278.5,114.3 273.6,111.3 " />
            <polygon points="302.7,119.9 273.6,111.3 269.1,107.7 " />
            <polygon points="302.7,119.9 269.1,107.7 265.2,103.5 " />
            <polygon points="302.7,119.9 265.2,103.5 262,98.9 " />
            <polygon points="302.7,119.9 262,98.9 259.3,93.8 " />
            <polygon points="302.7,119.9 259.3,93.8 257.4,88.2 " />
            <polygon points="302.7,119.9 257.4,88.2 256.2,82.3 " />
            <polygon points="255.9,76 256.2,69.7 257.4,63.8 " />
            <polygon points="255.9,76 257.4,63.8 259.3,58.2 " />
            <polygon points="255.9,76 259.3,58.2 262,53.1 " />
            <polygon points="255.9,76 262,53.1 265.2,48.5 " />
            <polygon points="255.9,76 265.2,48.5 269.1,44.3 " />
            <polygon points="255.9,76 269.1,44.3 273.6,40.7 " />
            <polygon points="255.9,76 273.6,40.7 278.5,37.7 " />
            <polygon points="255.9,76 278.5,37.7 284,35.3 " />
            <polygon points="255.9,76 284,35.3 289.9,33.5 " />
            <polygon points="255.9,76 289.9,33.5 296.1,32.4 " />
            <polygon points="302.7,32.1 310.6,32.6 317.9,34 " />
            <polygon points="302.7,32.1 317.9,34 324.6,36.4 " />
            <polygon points="302.7,32.1 324.6,36.4 330.6,39.7 " />
            <polygon points="302.7,32.1 330.6,39.7 335.8,43.9 " />
            <polygon points="340.3,48.9 322.5,64.8 319.9,62 " />
            <polygon points="340.3,48.9 319.9,62 317.2,59.5 " />
            <polygon points="340.3,48.9 317.2,59.5 314.2,57.6 " />
            <polygon points="340.3,48.9 314.2,57.6 311.1,56.1 " />
            <polygon points="340.3,48.9 311.1,56.1 307.7,55.3 " />
            <polygon points="322.5,87.2 340.3,103.1 335.8,108.1 " />
            <polygon points="322.5,87.2 335.8,108.1 330.6,112.2 " />
            <polygon points="322.5,87.2 330.6,112.2 324.6,115.5 " />
            <polygon points="322.5,87.2 324.6,115.5 317.9,118 " />
            <polygon points="322.5,87.2 317.9,118 310.6,119.4 " />
            <polygon points="319.9,90 322.5,87.2 310.6,119.4 " />
            <polygon points="319.9,90 310.6,119.4 302.7,119.9 " />
            <polygon points="302.7,119.9 256.2,82.3 255.9,76 " />
            <polygon points="255.9,76 296.1,32.4 302.7,32.1 " />
            <polygon points="302.7,32.1 335.8,43.9 340.3,48.9 " />
            <polygon points="302.7,32.1 340.3,48.9 307.7,55.3 " />
            <polygon points="302.7,32.1 307.7,55.3 304.1,55 " />
            <polygon points="302.7,32.1 304.1,55 298.6,55.6 " />
            <polygon points="302.7,32.1 298.6,55.6 293.9,57.5 " />
            <polygon points="302.7,32.1 293.9,57.5 289.9,60.7 " />
            <polygon points="302.7,32.1 289.9,60.7 286.8,64.9 " />
            <polygon points="317.2,92.5 319.9,90 302.7,119.9 " />
            <polygon points="255.9,76 302.7,32.1 286.8,64.9 " />
            <polygon points="255.9,76 286.8,64.9 285,70 " />
            <polygon points="255.9,76 285,70 284.4,76 " />
            <polygon points="255.9,76 284.4,76 285,82 " />
            <polygon points="255.9,76 285,82 286.8,87.1 " />
            <polygon points="255.9,76 286.8,87.1 289.9,91.3 " />
            <polygon points="255.9,76 289.9,91.3 293.9,94.5 " />
            <polygon points="314.2,94.4 317.2,92.5 302.7,119.9 " />
            <polygon points="302.7,119.9 255.9,76 293.9,94.5 " />
            <polygon points="302.7,119.9 293.9,94.5 298.6,96.4 " />
            <polygon points="302.7,119.9 298.6,96.4 304.1,97 " />
            <polygon points="302.7,119.9 304.1,97 307.7,96.7 " />
            <polygon points="302.7,119.9 307.7,96.7 311.1,95.9 " />
            <polygon points="302.7,119.9 311.1,95.9 314.2,94.4 " />
            <polygon points="422.7,118.5 416.4,119.6 409.7,119.9 " />
            <polygon points="422.7,118.5 409.7,119.9 403.1,119.6 " />
            <polygon points="422.7,118.5 403.1,119.6 396.8,118.5 " />
            <polygon points="422.7,118.5 396.8,118.5 390.8,116.7 " />
            <polygon points="422.7,118.5 390.8,116.7 385.3,114.2 " />
            <polygon points="422.7,118.5 385.3,114.2 380.2,111.2 " />
            <polygon points="422.7,118.5 380.2,111.2 375.7,107.5 " />
            <polygon points="422.7,118.5 375.7,107.5 371.8,103.3 " />
            <polygon points="422.7,118.5 371.8,103.3 368.5,98.6 " />
            <polygon points="422.7,118.5 368.5,98.6 365.8,93.5 " />
            <polygon points="422.7,118.5 365.8,93.5 363.9,88 " />
            <polygon points="422.7,118.5 363.9,88 362.7,82.2 " />
            <polygon points="422.7,118.5 362.7,82.2 362.3,76 " />
            <polygon points="362.3,76 390.9,76 391.1,80.1 " />
            <polygon points="362.3,76 391.1,80.1 392,83.9 " />
            <polygon points="362.3,76 392,83.9 393.4,87.2 " />
            <polygon points="362.3,76 393.4,87.2 395.3,90.1 " />
            <polygon points="362.3,76 395.3,90.1 397.5,92.6 " />
            <polygon points="362.3,76 397.5,92.6 400.2,94.5 " />
            <polygon points="391.1,71.8 390.9,76 362.3,76 " />
            <polygon points="391.1,71.8 362.3,76 362.7,69.8 " />
            <polygon points="391.1,71.8 362.7,69.8 363.9,63.9 " />
            <polygon points="391.1,71.8 363.9,63.9 365.8,58.4 " />
            <polygon points="391.1,71.8 365.8,58.4 368.5,53.3 " />
            <polygon points="391.1,71.8 368.5,53.3 371.8,48.7 " />
            <polygon points="391.1,71.8 371.8,48.7 375.7,44.5 " />
            <polygon points="391.1,71.8 375.7,44.5 380.2,40.8 " />
            <polygon points="391.1,71.8 380.2,40.8 385.3,37.8 " />
            <polygon points="391.1,71.8 385.3,37.8 390.8,35.3 " />
            <polygon points="391.1,71.8 390.8,35.3 396.8,33.5 " />
            <polygon points="396.8,33.5 403.1,32.4 409.7,32.1 " />
            <polygon points="396.8,33.5 409.7,32.1 416.4,32.4 " />
            <polygon points="396.8,33.5 416.4,32.4 422.7,33.5 " />
            <polygon points="396.8,33.5 422.7,33.5 428.7,35.3 " />
            <polygon points="396.8,33.5 428.7,35.3 434.2,37.8 " />
            <polygon points="396.8,33.5 434.2,37.8 439.2,40.8 " />
            <polygon points="396.8,33.5 439.2,40.8 443.7,44.5 " />
            <polygon points="396.8,33.5 443.7,44.5 447.6,48.7 " />
            <polygon points="396.8,33.5 447.6,48.7 450.9,53.3 " />
            <polygon points="396.8,33.5 450.9,53.3 453.6,58.4 " />
            <polygon points="396.8,33.5 453.6,58.4 455.5,63.9 " />
            <polygon points="396.8,33.5 455.5,63.9 456.7,69.8 " />
            <polygon points="396.8,33.5 456.7,69.8 457.1,76 " />
            <polygon points="396.8,33.5 457.1,76 456.7,82.2 " />
            <polygon points="396.8,33.5 456.7,82.2 455.5,88 " />
            <polygon points="455.5,88 453.6,93.5 450.9,98.6 " />
            <polygon points="455.5,88 450.9,98.6 447.6,103.3 " />
            <polygon points="455.5,88 447.6,103.3 443.7,107.5 " />
            <polygon points="455.5,88 443.7,107.5 439.2,111.2 " />
            <polygon points="455.5,88 439.2,111.2 434.2,114.2 " />
            <polygon points="455.5,88 434.2,114.2 428.7,116.7 " />
            <polygon points="455.5,88 428.7,116.7 422.7,118.5 " />
            <polygon points="422.7,118.5 362.3,76 400.2,94.5 " />
            <polygon points="422.7,118.5 400.2,94.5 403.2,95.9 " />
            <polygon points="422.7,118.5 403.2,95.9 406.4,96.7 " />
            <polygon points="422.7,118.5 406.4,96.7 409.7,97 " />
            <polygon points="422.7,118.5 409.7,97 413.1,96.7 " />
            <polygon points="422.7,118.5 413.1,96.7 416.3,95.9 " />
            <polygon points="422.7,118.5 416.3,95.9 419.2,94.5 " />
            <polygon points="422.7,118.5 419.2,94.5 421.9,92.6 " />
            <polygon points="422.7,118.5 421.9,92.6 424.1,90.1 " />
            <polygon points="422.7,118.5 424.1,90.1 426,87.2 " />
            <polygon points="422.7,118.5 426,87.2 427.4,83.9 " />
            <polygon points="422.7,118.5 427.4,83.9 428.3,80.1 " />
            <polygon points="392,68.1 391.1,71.8 396.8,33.5 " />
            <polygon points="455.5,88 422.7,118.5 428.3,80.1 " />
            <polygon points="455.5,88 428.3,80.1 428.5,76 " />
            <polygon points="455.5,88 428.5,76 428.3,71.8 " />
            <polygon points="455.5,88 428.3,71.8 427.4,68.1 " />
            <polygon points="455.5,88 427.4,68.1 426,64.7 " />
            <polygon points="455.5,88 426,64.7 424.1,61.8 " />
            <polygon points="455.5,88 424.1,61.8 421.9,59.4 " />
            <polygon points="393.4,64.7 392,68.1 396.8,33.5 " />
            <polygon points="396.8,33.5 455.5,88 421.9,59.4 " />
            <polygon points="396.8,33.5 421.9,59.4 419.2,57.5 " />
            <polygon points="396.8,33.5 419.2,57.5 416.3,56.1 " />
            <polygon points="396.8,33.5 416.3,56.1 413.1,55.3 " />
            <polygon points="396.8,33.5 413.1,55.3 409.7,55 " />
            <polygon points="396.8,33.5 409.7,55 406.4,55.3 " />
            <polygon points="396.8,33.5 406.4,55.3 403.2,56.1 " />
            <polygon points="396.8,33.5 403.2,56.1 400.2,57.5 " />
            <polygon points="396.8,33.5 400.2,57.5 397.5,59.4 " />
            <polygon points="396.8,33.5 397.5,59.4 395.3,61.8 " />
            <polygon points="396.8,33.5 395.3,61.8 393.4,64.7 " />
            <polygon points="575.2,34 539.7,118 511.8,118 " />
            <polygon points="511.8,118 476.3,34 506.8,34 " />
            <polygon points="511.8,118 506.8,34 526.8,83.1 " />
            <polygon points="526.8,83.1 547.3,34 575.2,34 " />
            <polygon points="526.8,83.1 575.2,34 511.8,118 " />
            <polygon points="588.6,118 630.9,83 647.2,83 " />
            <polygon points="639,61.8 630.9,83 588.6,118 " />
            <polygon points="639,61.8 588.6,118 625.3,34 " />
            <polygon points="639,61.8 625.3,34 653.2,34 " />
            <polygon points="639,61.8 653.2,34 689.9,118 " />
            <polygon points="689.9,118 660.6,118 655,103.4 " />
            <polygon points="623.1,103.4 617.4,118 588.6,118 " />
            <polygon points="623.1,103.4 588.6,118 647.2,83 " />
            <polygon points="647.2,83 639,61.8 689.9,118 " />
            <polygon points="647.2,83 689.9,118 655,103.4 " />
            <polygon points="647.2,83 655,103.4 623.1,103.4 " />
            <polygon points="740.8,34 740.8,118 712.5,118 " />
            <polygon points="740.8,34 712.5,118 712.5,34 " />
            <polygon points="272,166.5 269.2,173.2 262.3,180 " />
            <polygon points="272,166.5 262.3,180 270.1,162.5 " />
            <polygon points="272,166.5 270.1,162.5 274.1,162.5 " />
            <polygon points="272,166.5 274.1,162.5 281.9,180 " />
            <polygon points="281.9,180 277.6,180 276.1,176.3 " />
            <polygon points="268,176.3 266.4,180 262.3,180 " />
            <polygon points="268,176.3 262.3,180 269.2,173.2 " />
            <polygon points="268,176.3 269.2,173.2 274.8,173.2 " />
            <polygon points="274.8,173.2 272,166.5 281.9,180 " />
            <polygon points="274.8,173.2 281.9,180 276.1,176.3 " />
            <polygon points="274.8,173.2 276.1,176.3 268,176.3 " />
            <polygon points="302.8,162.5 302.8,180 298.7,180 " />
            <polygon points="302.8,162.5 298.7,180 298.7,162.5 " />
            <polygon points="326,175.1 326,180 321.9,180 " />
            <polygon points="326,175.1 321.9,180 321.9,162.5 " />
            <polygon points="321.9,162.5 326,165.8 326,171.9 " />
            <polygon points="329.3,165.8 326,165.8 321.9,162.5 " />
            <polygon points="329.3,165.8 321.9,162.5 329.4,162.5 " />
            <polygon points="329.3,165.8 329.4,162.5 332.6,162.9 " />
            <polygon points="329.3,165.8 332.6,162.9 335.1,164.2 " />
            <polygon points="329.3,165.8 335.1,164.2 336.6,166.2 " />
            <polygon points="336.6,166.2 337.1,168.9 336.9,170.7 " />
            <polygon points="336.6,166.2 336.9,170.7 336.2,172.2 " />
            <polygon points="336.6,166.2 336.2,172.2 335,173.5 " />
            <polygon points="336.6,166.2 335,173.5 333.5,174.4 " />
            <polygon points="333.5,174.4 337.4,180 333.1,180 " />
            <polygon points="333.5,174.4 333.1,180 329.7,175.1 " />
            <polygon points="333.5,174.4 329.7,175.1 326,175.1 " />
            <polygon points="326,175.1 321.9,162.5 326,171.9 " />
            <polygon points="326,175.1 326,171.9 329.3,171.9 " />
            <polygon points="326,175.1 329.3,171.9 330.9,171.7 " />
            <polygon points="326,175.1 330.9,171.7 332,171.1 " />
            <polygon points="330.9,166 329.3,165.8 336.6,166.2 " />
            <polygon points="333.5,174.4 326,175.1 332,171.1 " />
            <polygon points="333.5,174.4 332,171.1 332.8,170.1 " />
            <polygon points="333.5,174.4 332.8,170.1 333,168.9 " />
            <polygon points="332,166.6 330.9,166 336.6,166.2 " />
            <polygon points="336.6,166.2 333.5,174.4 333,168.9 " />
            <polygon points="336.6,166.2 333,168.9 332.8,167.6 " />
            <polygon points="336.6,166.2 332.8,167.6 332,166.6 " />
            <polygon points="393.7,180.3 391.7,180.1 389.9,179.6 " />
            <polygon points="393.7,180.3 389.9,179.6 388.3,178.8 " />
            <polygon points="393.7,180.3 388.3,178.8 386.9,177.7 " />
            <polygon points="393.7,180.3 386.9,177.7 385.8,176.4 " />
            <polygon points="393.7,180.3 385.8,176.4 384.9,174.9 " />
            <polygon points="393.7,180.3 384.9,174.9 384.4,173.1 " />
            <polygon points="384.2,171.3 384.4,169.4 384.9,167.6 " />
            <polygon points="384.2,171.3 384.9,167.6 385.8,166.1 " />
            <polygon points="384.2,171.3 385.8,166.1 386.9,164.8 " />
            <polygon points="384.2,171.3 386.9,164.8 388.3,163.7 " />
            <polygon points="384.2,171.3 388.3,163.7 389.9,162.9 " />
            <polygon points="384.2,171.3 389.9,162.9 391.7,162.4 " />
            <polygon points="393.7,162.2 395.9,162.4 397.8,163 " />
            <polygon points="393.7,162.2 397.8,163 399.5,164 " />
            <polygon points="400.9,165.3 398.3,167.7 396.3,166.2 " />
            <polygon points="398.3,174.8 400.9,177.2 399.5,178.5 " />
            <polygon points="398.3,174.8 399.5,178.5 397.8,179.5 " />
            <polygon points="398.3,174.8 397.8,179.5 395.8,180.1 " />
            <polygon points="396.3,176.3 398.3,174.8 395.8,180.1 " />
            <polygon points="396.3,176.3 395.8,180.1 393.7,180.3 " />
            <polygon points="393.7,180.3 384.4,173.1 384.2,171.3 " />
            <polygon points="384.2,171.3 391.7,162.4 393.7,162.2 " />
            <polygon points="393.7,162.2 399.5,164 400.9,165.3 " />
            <polygon points="393.7,162.2 400.9,165.3 396.3,166.2 " />
            <polygon points="393.7,162.2 396.3,166.2 393.9,165.7 " />
            <polygon points="393.7,162.2 393.9,165.7 392.3,165.8 " />
            <polygon points="393.7,162.2 392.3,165.8 391,166.4 " />
            <polygon points="393.7,162.2 391,166.4 389.8,167.2 " />
            <polygon points="393.9,176.9 396.3,176.3 393.7,180.3 " />
            <polygon points="384.2,171.3 393.7,162.2 389.8,167.2 " />
            <polygon points="384.2,171.3 389.8,167.2 389,168.3 " />
            <polygon points="384.2,171.3 389,168.3 388.5,169.7 " />
            <polygon points="384.2,171.3 388.5,169.7 388.3,171.3 " />
            <polygon points="384.2,171.3 388.3,171.3 388.5,172.8 " />
            <polygon points="384.2,171.3 388.5,172.8 389,174.2 " />
            <polygon points="384.2,171.3 389,174.2 389.8,175.3 " />
            <polygon points="384.2,171.3 389.8,175.3 391,176.1 " />
            <polygon points="392.3,176.7 393.9,176.9 393.7,180.3 " />
            <polygon points="393.7,180.3 384.2,171.3 391,176.1 " />
            <polygon points="393.7,180.3 391,176.1 392.3,176.7 " />
            <polygon points="430.7,179.6 428.9,180.1 426.9,180.3 " />
            <polygon points="430.7,179.6 426.9,180.3 424.9,180.1 " />
            <polygon points="430.7,179.6 424.9,180.1 423.1,179.6 " />
            <polygon points="430.7,179.6 423.1,179.6 421.4,178.8 " />
            <polygon points="430.7,179.6 421.4,178.8 420,177.7 " />
            <polygon points="430.7,179.6 420,177.7 418.9,176.4 " />
            <polygon points="430.7,179.6 418.9,176.4 418,174.9 " />
            <polygon points="430.7,179.6 418,174.9 417.5,173.1 " />
            <polygon points="417.5,173.1 417.3,171.3 421.4,171.3 " />
            <polygon points="417.5,173.1 421.4,171.3 421.6,172.8 " />
            <polygon points="417.5,173.1 421.6,172.8 422.1,174.2 " />
            <polygon points="417.5,173.1 422.1,174.2 423,175.3 " />
            <polygon points="417.5,173.1 423,175.3 424.1,176.1 " />
            <polygon points="421.6,169.7 421.4,171.3 417.3,171.3 " />
            <polygon points="421.6,169.7 417.3,171.3 417.5,169.4 " />
            <polygon points="421.6,169.7 417.5,169.4 418,167.7 " />
            <polygon points="421.6,169.7 418,167.7 418.9,166.1 " />
            <polygon points="421.6,169.7 418.9,166.1 420,164.8 " />
            <polygon points="421.6,169.7 420,164.8 421.4,163.7 " />
            <polygon points="421.6,169.7 421.4,163.7 423.1,162.9 " />
            <polygon points="423.1,162.9 424.9,162.4 426.9,162.2 " />
            <polygon points="423.1,162.9 426.9,162.2 428.9,162.4 " />
            <polygon points="423.1,162.9 428.9,162.4 430.7,162.9 " />
            <polygon points="423.1,162.9 430.7,162.9 432.3,163.7 " />
            <polygon points="423.1,162.9 432.3,163.7 433.7,164.8 " />
            <polygon points="423.1,162.9 433.7,164.8 434.9,166.1 " />
            <polygon points="423.1,162.9 434.9,166.1 435.7,167.6 " />
            <polygon points="423.1,162.9 435.7,167.6 436.3,169.4 " />
            <polygon points="436.3,169.4 436.4,171.3 436.3,173.1 " />
            <polygon points="436.3,169.4 436.3,173.1 435.7,174.9 " />
            <polygon points="436.3,169.4 435.7,174.9 434.9,176.4 " />
            <polygon points="436.3,169.4 434.9,176.4 433.7,177.7 " />
            <polygon points="436.3,169.4 433.7,177.7 432.3,178.8 " />
            <polygon points="436.3,169.4 432.3,178.8 430.7,179.6 " />
            <polygon points="430.7,179.6 417.5,173.1 424.1,176.1 " />
            <polygon points="430.7,179.6 424.1,176.1 425.4,176.7 " />
            <polygon points="430.7,179.6 425.4,176.7 426.9,176.9 " />
            <polygon points="430.7,179.6 426.9,176.9 428.3,176.7 " />
            <polygon points="430.7,179.6 428.3,176.7 429.7,176.1 " />
            <polygon points="430.7,179.6 429.7,176.1 430.8,175.3 " />
            <polygon points="430.7,179.6 430.8,175.3 431.6,174.2 " />
            <polygon points="430.7,179.6 431.6,174.2 432.2,172.8 " />
            <polygon points="422.1,168.3 421.6,169.7 423.1,162.9 " />
            <polygon points="436.3,169.4 430.7,179.6 432.2,172.8 " />
            <polygon points="436.3,169.4 432.2,172.8 432.3,171.3 " />
            <polygon points="436.3,169.4 432.3,171.3 432.2,169.7 " />
            <polygon points="436.3,169.4 432.2,169.7 431.6,168.3 " />
            <polygon points="436.3,169.4 431.6,168.3 430.8,167.2 " />
            <polygon points="436.3,169.4 430.8,167.2 429.7,166.4 " />
            <polygon points="423,167.2 422.1,168.3 423.1,162.9 " />
            <polygon points="423.1,162.9 436.3,169.4 429.7,166.4 " />
            <polygon points="423.1,162.9 429.7,166.4 428.3,165.8 " />
            <polygon points="423.1,162.9 428.3,165.8 426.9,165.7 " />
            <polygon points="423.1,162.9 426.9,165.7 425.4,165.8 " />
            <polygon points="423.1,162.9 425.4,165.8 424.1,166.4 " />
            <polygon points="423.1,162.9 424.1,166.4 423,167.2 " />
            <polygon points="458.5,169.4 458.5,180 454.5,180 " />
            <polygon points="458.5,169.4 454.5,180 454.5,162.5 " />
            <polygon points="458.5,169.4 454.5,162.5 457.8,162.5 " />
            <polygon points="458.5,169.4 457.8,162.5 466.5,173.2 " />
            <polygon points="466.5,173.2 466.5,162.5 470.5,162.5 " />
            <polygon points="466.5,173.2 470.5,162.5 470.5,180 " />
            <polygon points="466.5,173.2 470.5,180 467.2,180 " />
            <polygon points="466.5,173.2 467.2,180 458.5,169.4 " />
            <polygon points="502.7,178.9 500.3,179.7 497.6,180 " />
            <polygon points="502.7,178.9 497.6,180 489.7,180 " />
            <polygon points="489.7,180 489.7,162.5 493.7,165.8 " />
            <polygon points="489.7,180 493.7,165.8 493.7,176.7 " />
            <polygon points="489.7,180 493.7,176.7 497.4,176.7 " />
            <polygon points="489.7,180 497.4,176.7 499.1,176.5 " />
            <polygon points="489.7,180 499.1,176.5 500.5,176 " />
            <polygon points="497.4,165.8 493.7,165.8 489.7,162.5 " />
            <polygon points="497.4,165.8 489.7,162.5 497.6,162.5 " />
            <polygon points="497.4,165.8 497.6,162.5 500.3,162.8 " />
            <polygon points="497.4,165.8 500.3,162.8 502.7,163.6 " />
            <polygon points="497.4,165.8 502.7,163.6 504.6,164.9 " />
            <polygon points="497.4,165.8 504.6,164.9 506.1,166.6 " />
            <polygon points="506.1,166.6 507,168.8 507.3,171.3 " />
            <polygon points="506.1,166.6 507.3,171.3 507,173.7 " />
            <polygon points="506.1,166.6 507,173.7 506.1,175.9 " />
            <polygon points="506.1,166.6 506.1,175.9 504.6,177.6 " />
            <polygon points="506.1,166.6 504.6,177.6 502.7,178.9 " />
            <polygon points="502.7,178.9 489.7,180 500.5,176 " />
            <polygon points="502.7,178.9 500.5,176 501.6,175.2 " />
            <polygon points="502.7,178.9 501.6,175.2 502.5,174.1 " />
            <polygon points="502.7,178.9 502.5,174.1 503,172.8 " />
            <polygon points="502.7,178.9 503,172.8 503.2,171.3 " />
            <polygon points="499.1,166 497.4,165.8 506.1,166.6 " />
            <polygon points="506.1,166.6 502.7,178.9 503.2,171.3 " />
            <polygon points="506.1,166.6 503.2,171.3 503,169.7 " />
            <polygon points="506.1,166.6 503,169.7 502.5,168.4 " />
            <polygon points="506.1,166.6 502.5,168.4 501.6,167.3 " />
            <polygon points="506.1,166.6 501.6,167.3 500.5,166.5 " />
            <polygon points="506.1,166.6 500.5,166.5 499.1,166 " />
            <polygon points="529.4,162.5 529.4,180 525.3,180 " />
            <polygon points="529.4,162.5 525.3,180 525.3,162.5 " />
            <polygon points="556.2,165.8 556.2,180 552.2,180 " />
            <polygon points="556.2,165.8 552.2,180 552.2,165.8 " />
            <polygon points="552.2,165.8 546.6,165.8 546.6,162.5 " />
            <polygon points="552.2,165.8 546.6,162.5 561.8,162.5 " />
            <polygon points="561.8,162.5 561.8,165.8 556.2,165.8 " />
            <polygon points="561.8,162.5 556.2,165.8 552.2,165.8 " />
            <polygon points="583,162.5 583,180 579,180 " />
            <polygon points="583,162.5 579,180 579,162.5 " />
            <polygon points="614.5,179.6 612.7,180.1 610.7,180.3 " />
            <polygon points="614.5,179.6 610.7,180.3 608.7,180.1 " />
            <polygon points="614.5,179.6 608.7,180.1 606.9,179.6 " />
            <polygon points="614.5,179.6 606.9,179.6 605.2,178.8 " />
            <polygon points="614.5,179.6 605.2,178.8 603.8,177.7 " />
            <polygon points="614.5,179.6 603.8,177.7 602.7,176.4 " />
            <polygon points="614.5,179.6 602.7,176.4 601.8,174.9 " />
            <polygon points="614.5,179.6 601.8,174.9 601.3,173.1 " />
            <polygon points="601.3,173.1 601.1,171.3 605.2,171.3 " />
            <polygon points="601.3,173.1 605.2,171.3 605.4,172.8 " />
            <polygon points="601.3,173.1 605.4,172.8 605.9,174.2 " />
            <polygon points="601.3,173.1 605.9,174.2 606.8,175.3 " />
            <polygon points="601.3,173.1 606.8,175.3 607.9,176.1 " />
            <polygon points="605.4,169.7 605.2,171.3 601.1,171.3 " />
            <polygon points="605.4,169.7 601.1,171.3 601.3,169.4 " />
            <polygon points="605.4,169.7 601.3,169.4 601.8,167.7 " />
            <polygon points="605.4,169.7 601.8,167.7 602.7,166.1 " />
            <polygon points="605.4,169.7 602.7,166.1 603.8,164.8 " />
            <polygon points="605.4,169.7 603.8,164.8 605.2,163.7 " />
            <polygon points="605.4,169.7 605.2,163.7 606.9,162.9 " />
            <polygon points="606.9,162.9 608.7,162.4 610.7,162.2 " />
            <polygon points="606.9,162.9 610.7,162.2 612.7,162.4 " />
            <polygon points="606.9,162.9 612.7,162.4 614.5,162.9 " />
            <polygon points="606.9,162.9 614.5,162.9 616.1,163.7 " />
            <polygon points="606.9,162.9 616.1,163.7 617.5,164.8 " />
            <polygon points="606.9,162.9 617.5,164.8 618.7,166.1 " />
            <polygon points="606.9,162.9 618.7,166.1 619.5,167.6 " />
            <polygon points="606.9,162.9 619.5,167.6 620.1,169.4 " />
            <polygon points="620.1,169.4 620.2,171.3 620.1,173.1 " />
            <polygon points="620.1,169.4 620.1,173.1 619.5,174.9 " />
            <polygon points="620.1,169.4 619.5,174.9 618.7,176.4 " />
            <polygon points="620.1,169.4 618.7,176.4 617.5,177.7 " />
            <polygon points="620.1,169.4 617.5,177.7 616.1,178.8 " />
            <polygon points="620.1,169.4 616.1,178.8 614.5,179.6 " />
            <polygon points="614.5,179.6 601.3,173.1 607.9,176.1 " />
            <polygon points="614.5,179.6 607.9,176.1 609.2,176.7 " />
            <polygon points="614.5,179.6 609.2,176.7 610.7,176.9 " />
            <polygon points="614.5,179.6 610.7,176.9 612.1,176.7 " />
            <polygon points="614.5,179.6 612.1,176.7 613.5,176.1 " />
            <polygon points="614.5,179.6 613.5,176.1 614.6,175.3 " />
            <polygon points="614.5,179.6 614.6,175.3 615.4,174.2 " />
            <polygon points="614.5,179.6 615.4,174.2 616,172.8 " />
            <polygon points="605.9,168.3 605.4,169.7 606.9,162.9 " />
            <polygon points="620.1,169.4 614.5,179.6 616,172.8 " />
            <polygon points="620.1,169.4 616,172.8 616.1,171.3 " />
            <polygon points="620.1,169.4 616.1,171.3 616,169.7 " />
            <polygon points="620.1,169.4 616,169.7 615.4,168.3 " />
            <polygon points="620.1,169.4 615.4,168.3 614.6,167.2 " />
            <polygon points="620.1,169.4 614.6,167.2 613.5,166.4 " />
            <polygon points="606.8,167.2 605.9,168.3 606.9,162.9 " />
            <polygon points="606.9,162.9 620.1,169.4 613.5,166.4 " />
            <polygon points="606.9,162.9 613.5,166.4 612.1,165.8 " />
            <polygon points="606.9,162.9 612.1,165.8 610.7,165.7 " />
            <polygon points="606.9,162.9 610.7,165.7 609.2,165.8 " />
            <polygon points="606.9,162.9 609.2,165.8 607.9,166.4 " />
            <polygon points="606.9,162.9 607.9,166.4 606.8,167.2 " />
            <polygon points="642.3,169.4 642.3,180 638.3,180 " />
            <polygon points="642.3,169.4 638.3,180 638.3,162.5 " />
            <polygon points="642.3,169.4 638.3,162.5 641.6,162.5 " />
            <polygon points="642.3,169.4 641.6,162.5 650.3,173.2 " />
            <polygon points="650.3,173.2 650.3,162.5 654.3,162.5 " />
            <polygon points="650.3,173.2 654.3,162.5 654.3,180 " />
            <polygon points="650.3,173.2 654.3,180 651,180 " />
            <polygon points="650.3,173.2 651,180 642.3,169.4 " />
            <polygon points="687,176.8 687,180 673.5,180 " />
            <polygon points="673.5,162.5 686.7,162.5 686.7,165.8 " />
            <polygon points="673.5,162.5 686.7,165.8 677.5,165.8 " />
            <polygon points="673.5,162.5 677.5,165.8 677.5,169.6 " />
            <polygon points="677.5,169.6 685.6,169.6 685.6,172.7 " />
            <polygon points="677.5,169.6 685.6,172.7 677.5,172.7 " />
            <polygon points="677.5,176.8 687,176.8 673.5,180 " />
            <polygon points="677.5,176.8 673.5,180 673.5,162.5 " />
            <polygon points="673.5,162.5 677.5,169.6 677.5,172.7 " />
            <polygon points="673.5,162.5 677.5,172.7 677.5,176.8 " />
            <polygon points="709.3,175.1 709.3,180 705.3,180 " />
            <polygon points="709.3,175.1 705.3,180 705.3,162.5 " />
            <polygon points="705.3,162.5 709.3,165.8 709.3,171.9 " />
            <polygon points="712.6,165.8 709.3,165.8 705.3,162.5 " />
            <polygon points="712.6,165.8 705.3,162.5 712.7,162.5 " />
            <polygon points="712.6,165.8 712.7,162.5 716,162.9 " />
            <polygon points="712.6,165.8 716,162.9 718.4,164.2 " />
            <polygon points="712.6,165.8 718.4,164.2 719.9,166.2 " />
            <polygon points="719.9,166.2 720.4,168.9 720.2,170.7 " />
            <polygon points="719.9,166.2 720.2,170.7 719.5,172.2 " />
            <polygon points="719.9,166.2 719.5,172.2 718.4,173.5 " />
            <polygon points="719.9,166.2 718.4,173.5 716.9,174.4 " />
            <polygon points="716.9,174.4 720.8,180 716.4,180 " />
            <polygon points="716.9,174.4 716.4,180 713,175.1 " />
            <polygon points="716.9,174.4 713,175.1 709.3,175.1 " />
            <polygon points="709.3,175.1 705.3,162.5 709.3,171.9 " />
            <polygon points="709.3,175.1 709.3,171.9 712.6,171.9 " />
            <polygon points="709.3,175.1 712.6,171.9 714.2,171.7 " />
            <polygon points="709.3,175.1 714.2,171.7 715.4,171.1 " />
            <polygon points="714.2,166 712.6,165.8 719.9,166.2 " />
            <polygon points="716.9,174.4 709.3,175.1 715.4,171.1 " />
            <polygon points="716.9,174.4 715.4,171.1 716.1,170.1 " />
            <polygon points="716.9,174.4 716.1,170.1 716.3,168.9 " />
            <polygon points="715.4,166.6 714.2,166 719.9,166.2 " />
            <polygon points="719.9,166.2 716.9,174.4 716.3,168.9 " />
            <polygon points="719.9,166.2 716.3,168.9 716.1,167.6 " />
            <polygon points="719.9,166.2 716.1,167.6 715.4,166.6 " />
            <polygon points="744.4,180.3 742.3,180.2 740.4,179.7 " />
            <polygon points="744.4,180.3 740.4,179.7 738.6,179.1 " />
            <polygon points="737.3,178.3 738.6,175.2 739.9,176 " />
            <polygon points="737.3,178.3 739.9,176 741.3,176.5 " />
            <polygon points="737.3,178.3 741.3,176.5 742.8,176.9 " />
            <polygon points="744.8,173.1 743.8,172.9 742.7,172.6 " />
            <polygon points="744.8,173.1 742.7,172.6 741.6,172.3 " />
            <polygon points="744.8,173.1 741.6,172.3 740.6,171.9 " />
            <polygon points="744.8,173.1 740.6,171.9 739.6,171.4 " />
            <polygon points="744.8,173.1 739.6,171.4 738.8,170.8 " />
            <polygon points="744.8,173.1 738.8,170.8 738.2,169.9 " />
            <polygon points="744.8,173.1 738.2,169.9 737.8,168.9 " />
            <polygon points="737.6,167.7 737.8,166.2 738.4,164.9 " />
            <polygon points="737.6,167.7 738.4,164.9 739.4,163.8 " />
            <polygon points="737.6,167.7 739.4,163.8 740.9,162.9 " />
            <polygon points="737.6,167.7 740.9,162.9 742.7,162.4 " />
            <polygon points="745,162.2 746.6,162.3 748.2,162.6 " />
            <polygon points="745,162.2 748.2,162.6 749.7,163.1 " />
            <polygon points="751.1,163.8 749.8,166.8 748.6,166.2 " />
            <polygon points="751.1,163.8 748.6,166.2 747.4,165.8 " />
            <polygon points="751.1,163.8 747.4,165.8 746.1,165.5 " />
            <polygon points="744.6,169.5 745.6,169.7 746.7,170 " />
            <polygon points="744.6,169.5 746.7,170 747.8,170.3 " />
            <polygon points="744.6,169.5 747.8,170.3 748.8,170.7 " />
            <polygon points="744.6,169.5 748.8,170.7 749.8,171.2 " />
            <polygon points="744.6,169.5 749.8,171.2 750.6,171.8 " />
            <polygon points="744.6,169.5 750.6,171.8 751.3,172.6 " />
            <polygon points="744.6,169.5 751.3,172.6 751.7,173.6 " />
            <polygon points="751.8,174.9 751.6,176.3 751,177.6 " />
            <polygon points="751.8,174.9 751,177.6 750,178.7 " />
            <polygon points="751.8,174.9 750,178.7 748.5,179.6 " />
            <polygon points="751.8,174.9 748.5,179.6 746.7,180.1 " />
            <polygon points="745.8,173.4 744.8,173.1 737.8,168.9 " />
            <polygon points="743.6,169.2 744.6,169.5 751.7,173.6 " />
            <polygon points="746.6,173.7 745.8,173.4 737.8,168.9 " />
            <polygon points="742.8,168.9 743.6,169.2 751.7,173.6 " />
            <polygon points="742.8,168.9 751.7,173.6 751.8,174.9 " />
            <polygon points="751.8,174.9 746.7,180.1 744.4,180.3 " />
            <polygon points="744.4,180.3 738.6,179.1 737.3,178.3 " />
            <polygon points="744.4,180.3 737.3,178.3 742.8,176.9 " />
            <polygon points="744.4,180.3 742.8,176.9 744.4,177.1 " />
            <polygon points="744.4,180.3 744.4,177.1 746,176.9 " />
            <polygon points="744.4,180.3 746,176.9 747,176.5 " />
            <polygon points="744.4,180.3 747,176.5 747.6,175.9 " />
            <polygon points="746.6,173.7 737.8,168.9 737.6,167.7 " />
            <polygon points="737.6,167.7 742.7,162.4 745,162.2 " />
            <polygon points="737.6,167.7 745,162.2 749.7,163.1 " />
            <polygon points="749.7,163.1 751.1,163.8 746.1,165.5 " />
            <polygon points="749.7,163.1 746.1,165.5 745,165.5 " />
            <polygon points="749.7,163.1 745,165.5 743.4,165.6 " />
            <polygon points="742.2,168.5 742.8,168.9 751.8,174.9 " />
            <polygon points="751.8,174.9 744.4,180.3 747.6,175.9 " />
            <polygon points="751.8,174.9 747.6,175.9 747.8,175.2 " />
            <polygon points="751.8,174.9 747.8,175.2 747.7,174.5 " />
            <polygon points="751.8,174.9 747.7,174.5 747.2,174.1 " />
            <polygon points="751.8,174.9 747.2,174.1 746.6,173.7 " />
            <polygon points="751.8,174.9 746.6,173.7 737.6,167.7 " />
            <polygon points="737.6,167.7 749.7,163.1 743.4,165.6 " />
            <polygon points="737.6,167.7 743.4,165.6 742.4,166 " />
            <polygon points="737.6,167.7 742.4,166 741.8,166.7 " />
            <polygon points="737.6,167.7 741.8,166.7 741.6,167.5 " />
            <polygon points="737.6,167.7 741.6,167.5 741.8,168.1 " />
            <polygon points="737.6,167.7 741.8,168.1 742.2,168.5 " />
            <polygon points="737.6,167.7 742.2,168.5 751.8,174.9 " />
          </g>
        </svg>
      </figure>
    </div>
  );
};

export default ExactSvgPreloader;
