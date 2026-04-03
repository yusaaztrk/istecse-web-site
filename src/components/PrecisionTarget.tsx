import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const PrecisionTarget = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const targetRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=200%',
                scrub: 1,
                pin: true,
            }
        });

        // 1. Initial State: Target Reveal phase
        tl.fromTo(targetRef.current,
            { scale: 0.5, rotateX: 30, opacity: 0 },
            { scale: 1.2, rotateX: 0, opacity: 1, duration: 2, ease: 'power2.out' }
        );

        // 2. Data Arrows (Light Beams hitting centers)
        const arrows = ['.arrow-1', '.arrow-2', '.arrow-3', '.arrow-4'];
        tl.fromTo(arrows,
            { opacity: 0, x: (i) => i % 2 === 0 ? -300 : 300, y: (i) => i < 2 ? -200 : 200, scale: 0 },
            { opacity: 1, x: 0, y: 0, scale: 1, stagger: 0.2, duration: 1.5, ease: 'back.in(2)' },
            0.5
        );

        // 3. Status counters and labels reveal
        tl.fromTo('.target-status',
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, stagger: 0.3, duration: 1, ease: 'elastic.out(1, 0.5)' },
            1.5
        );

        // Slow hover rotation
        gsap.to(targetRef.current, {
            rotateY: 15,
            rotateX: 10,
            duration: 5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="precision-target-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0c0c0c] pointer-events-none">
            
            {/* Ambient Background Glow (Yellow/Gold) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-yellow-500/5 blur-[150px] rounded-full z-0" />

            {/* SVG Target Construction */}
            <svg 
                ref={targetRef}
                viewBox="0 0 400 400" 
                className="relative z-10 w-[300px] md:w-[600px] h-auto overflow-visible preserve-3d"
            >
                <defs>
                   <radialGradient id="target-gold" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#facc15" />
                      <stop offset="100%" stopColor="#ca8a04" />
                   </radialGradient>
                   <filter id="glow-target">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                   </filter>
                </defs>

                {/* Target Rings */}
                <circle cx="200" cy="200" r="180" fill="none" stroke="#333" strokeWidth="2" />
                <circle cx="200" cy="200" r="140" fill="none" stroke="#222" strokeWidth="1" />
                <circle cx="200" cy="200" r="100" fill="none" stroke="#444" strokeWidth="0.5" opacity="0.5" />
                
                {/* Main Bullseye (Glowing Gold) */}
                <circle cx="200" cy="200" r="50" fill="url(#target-gold)" filter="url(#glow-target)" opacity="0.8" />
                <circle cx="200" cy="200" r="20" fill="white" className="animate-pulse" />

                {/* Incoming Data Arrows (Beams of Light) */}
                <g className="arrows-container" filter="url(#glow-target)">
                    <circle className="arrow-1" cx="200" cy="200" r="8" fill="#facc15" />
                    <circle className="arrow-2" cx="200" cy="200" r="6" fill="#fef08a" opacity="0.8" />
                    <circle className="arrow-3" cx="200" cy="200" r="4" fill="#a16207" />
                    <circle className="arrow-4" cx="200" cy="200" r="10" fill="#f8fafc" opacity="0.5" />
                </g>

                {/* Grid Lines across target */}
                <g stroke="white" strokeWidth="0.1" opacity="0.1">
                    <line x1="0" y1="200" x2="400" y2="200" />
                    <line x1="200" y1="0" x2="200" y2="400" />
                </g>
            </svg>

            {/* Micro Status Labels (Turkish) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 font-sans">
                <div className="target-status absolute top-[25%] left-[20%] glass px-6 py-3 rounded-2xl border border-yellow-500/20 shadow-2xl backdrop-blur-xl">
                   <div className="text-[10px] text-yellow-300/50 uppercase tracking-widest font-bold">Dönüşüm</div>
                   <div className="text-2xl font-black text-white">%12.4</div>
                </div>
                <div className="target-status absolute top-[60%] right-[15%] glass px-6 py-3 rounded-2xl border border-yellow-500/20 shadow-2xl backdrop-blur-xl">
                   <div className="text-[10px] text-yellow-300/50 uppercase tracking-widest font-bold">Maliyet / ROI</div>
                   <div className="text-2xl font-black text-white">4.8x</div>
                </div>
                <div className="target-status absolute bottom-[15%] left-[30%] glass px-6 py-3 rounded-2xl border border-yellow-500/20 shadow-2xl backdrop-blur-xl text-center">
                   <div className="text-[10px] text-yellow-300/50 uppercase tracking-widest font-bold font-sans">Erişim</div>
                   <div className="text-2xl font-black text-white">2.4M+</div>
                </div>
            </div>

            {/* Background Labels (Turkish) */}
            <div className="absolute top-[10%] left-[5%] text-[10vw] font-black italic text-yellow-500/5 uppercase select-none tracking-tighter">HEDEF</div>
            <div className="absolute bottom-[10%] right-[5%] text-[10vw] font-black italic text-white/5 uppercase select-none tracking-tighter">BÜYÜME</div>

        </div>
    );
};
