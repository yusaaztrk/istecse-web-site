import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const LogoBlueprint = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const circleGroupRef = useRef<SVGGElement>(null);
    const lineGroupRef = useRef<SVGGElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=150%',
                scrub: 1,
                pin: true,
            }
        });

        // 1. Initial State: Scattered lines and circles (Colorful)
        if (circleGroupRef.current && lineGroupRef.current) {
            const circles = circleGroupRef.current.children;
            const lines = lineGroupRef.current.children;

            tl.fromTo(circles, 
                { opacity: 0, scale: 0, rotate: -180, x: (i) => i % 2 === 0 ? -200 : 200, y: (i) => i % 2 === 0 ? -100 : 100 },
                { opacity: 0.6, scale: 1, rotate: 0, x: 0, y: 0, duration: 2, stagger: 0.1, ease: 'back.out(1.7)' }
            );

            tl.fromTo(lines,
                { opacity: 0, scaleX: 0, x: (i) => i % 2 === 0 ? 100 : -100 },
                { opacity: 0.4, scaleX: 1, x: 0, duration: 1.5, stagger: 0.1 },
                0.5
            );

            // 2. Converge to a "Logo Form" (Golden Ratio alignment)
            tl.to(circles, {
                strokeWidth: 1,
                stroke: '#d4af37', // Gold
                duration: 1,
                ease: 'power2.inOut'
            }, 1.5);

            tl.to(lines, {
                stroke: '#c0c0c0', // Silver
                duration: 1,
                ease: 'power2.inOut'
            }, 1.5);

            // 3. Final Reveal: The Logo Fills
            tl.to('.logo-final-fill', {
                opacity: 1,
                scale: 1,
                rotate: 360,
                duration: 1.5,
                ease: 'elastic.out(1, 0.5)'
            }, 2);
        }

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="logo-blueprint-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0f0e0d] pointer-events-none">
            
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 z-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
            <div className="absolute inset-0 z-0 opacity-[0.05]" 
                style={{ backgroundImage: 'radial-gradient(#d4af37 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
            />

            {/* SVG Construction Area */}
            <svg viewBox="0 0 400 400" className="relative z-10 w-[300px] md:w-[600px] h-auto overflow-visible">
                {/* 1. Golden Ratio Circles (Construction lines) */}
                <g ref={circleGroupRef} fill="none" strokeWidth="0.5">
                    <circle cx="200" cy="200" r="100" stroke="#d4af37" /> {/* Gold */}
                    <circle cx="200" cy="200" r="61.8" stroke="#c0c0c0" /> {/* Silver */}
                    <circle cx="200" cy="200" r="38.2" stroke="#b87333" /> {/* Copper */}
                    <circle cx="200" cy="200" r="23.6" stroke="#d4af37" /> {/* Gold */}
                </g>

                {/* 2. Construction Lines (Symmetry) */}
                <g ref={lineGroupRef} strokeWidth="0.2" opacity="0.3">
                    <line x1="0" y1="200" x2="400" y2="200" stroke="#c0c0c0" /> {/* Silver */}
                    <line x1="200" y1="0" x2="200" y2="400" stroke="#c0c0c0" />
                    <line x1="50" y1="50" x2="350" y2="350" stroke="#b87333" /> {/* Copper */}
                    <line x1="350" y1="50" x2="50" y2="350" stroke="#b87333" /> 
                </g>

                {/* 3. The Final Logo (Revealed slowly) */}
                <g className="logo-final-fill opacity-0 scale-50 origin-center">
                    {/* Abstract Stylized Shape (Diamond/Geometric) */}
                    <path 
                        d="M200 130 L270 200 L200 270 L130 200 Z" 
                        fill="url(#logo-grad)" 
                        filter="drop-shadow(0 0 20px rgba(236,72,153,0.3))"
                    />
                    <circle cx="200" cy="200" r="10" fill="white" />
                </g>

                <defs>
                    <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#d4af37" />
                        <stop offset="100%" stopColor="#b87333" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Float Floating Design Labels */}
            <div className="absolute top-[10%] left-[10%] text-9xl font-black italic text-yellow-500/5 select-none uppercase tracking-tighter">Elite</div>
            <div className="absolute bottom-[10%] right-[10%] text-9xl font-black italic text-gray-500/5 select-none uppercase tracking-tighter">Icon</div>

        </div>
    );
};
