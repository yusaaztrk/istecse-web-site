import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export const ShapeOverlay = ({ onComplete }: { onComplete?: () => void }) => {
  const overlayRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [isOpened, setIsOpened] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);
  
  const numPoints = 10;
  const numPaths = 2;
  const delayPointsMax = 0.3;
  const delayPerPath = 0.25;
  const duration = 0.9;
  
  const pointsDelay = useRef<number[]>([]);
  const allPoints = useRef<number[][]>([]);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const textElementRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const hasTriggered = useRef(false);

  useEffect(() => {
    // Check if already shown in this session
    const hasShown = sessionStorage.getItem('istecse_overlay_shown');
    if (hasShown) {
      setShouldRender(false);
      if (onComplete) onComplete();
      return;
    }

    // Initialize points at 100 (Full)
    const pointsArray: number[][] = [];
    for (let i = 0; i < numPaths; i++) {
      let points: number[] = [];
      for (let j = 0; j < numPoints; j++) {
        points.push(100);
      }
      pointsArray.push(points);
    }
    allPoints.current = pointsArray;

    tl.current = gsap.timeline({
      onUpdate: render,
      paused: true,
      defaults: {
        ease: "power2.inOut",
        duration: duration
      }
    });

    // Initial render (Full)
    render();

    // Show text initially
    gsap.set(textElementRef.current, { opacity: 1, scale: 1 });

    // Auto-close after a delay
    const timeout = setTimeout(() => {
      handleClose();
    }, 2500);

    const handleScroll = () => {
      if (window.scrollY > 10) {
        handleClose();
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleClose = () => {
    if (!isAnimating.current && !hasTriggered.current) {
      sessionStorage.setItem('istecse_overlay_shown', 'true');
      hasTriggered.current = true;
      isAnimating.current = true;
      toggle();
    }
  };

  const onClick = () => {
    handleClose();
  };

  const render = () => {
    if (!allPoints.current.length) return;
    
    for (let i = 0; i < numPaths; i++) {
      const path = pathRefs.current[i];
      const points = allPoints.current[i];
      if (!path) continue;
      
      let d = "";
      // Original logic from user snippet
      d += isOpened ? `M 0 0 V ${points[0]} C` : `M 0 ${points[0]} C`;
      
      for (let j = 0; j < numPoints - 1; j++) {
        let p = (j + 1) / (numPoints - 1) * 100;
        let cp = p - (1 / (numPoints - 1) * 100) / 2;
        d += ` ${cp} ${points[j]} ${cp} ${points[j+1]} ${p} ${points[j+1]}`;
      }
      
      d += isOpened ? ` V 100 H 0` : ` V 0 H 0`;
      path.setAttribute("d", d);
    }
  };

  const toggle = () => {
    if (!tl.current) return;
    
    tl.current.progress(0).clear();
    
    for (let i = 0; i < numPoints; i++) {
      pointsDelay.current[i] = Math.random() * delayPointsMax;
    }
    
    for (let i = 0; i < numPaths; i++) {
      let points = allPoints.current[i];
      let pathDelay = delayPerPath * (isOpened ? i : (numPaths - i - 1));
          
      for (let j = 0; j < numPoints; j++) {      
        let delay = pointsDelay.current[j];      
        tl.current.to(points, {
          [j]: 0,
          duration: duration
        }, delay + pathDelay);
      }
    }

    // Animate text out
    gsap.to(textElementRef.current, {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      ease: "power3.in"
    });

    tl.current.eventCallback("onComplete", () => {
      isAnimating.current = false;
      if (onComplete) {
        onComplete();
      }
    });

    tl.current.play();
  };

  if (!shouldRender) return null;

  return (
    <>
      <div 
        className="fixed inset-0 z-[110] cursor-pointer"
        onClick={onClick}
        style={{ pointerEvents: isAnimating.current || !hasTriggered.current ? 'auto' : 'none' }}
      />
      <svg 
        ref={overlayRef}
        className="shape-overlays fixed inset-0 w-full h-full z-[100] pointer-events-none"
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#007065" />
            <stop offset="100%" stopColor="#00dbc6" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00dbc6" />
            <stop offset="100%" stopColor="#67FCDE" />
          </linearGradient>
        </defs>
        <path 
          ref={el => pathRefs.current[0] = el}
          className="shape-overlays__path" 
          fill="url(#gradient2)"
        />
        <path 
          ref={el => pathRefs.current[1] = el}
          className="shape-overlays__path" 
          fill="url(#gradient1)"
        />
      </svg>

      {/* ISTECSE Text Overlay */}
      <div 
        ref={textElementRef}
        className="fixed inset-0 z-[105] flex items-center justify-center pointer-events-none opacity-0 scale-90"
      >
        <h2 className="text-6xl md:text-9xl font-black tracking-[0.2em] text-white">
          ISTECSE
        </h2>
      </div>
    </>
  );
};
