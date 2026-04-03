import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const TransactionGlobe = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const globeRef = useRef<SVGSVGElement>(null);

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

        // 1. Initial State: Globe Rotation and Reveal
        tl.fromTo(globeRef.current,
            { scale: 0.5, rotateY: -180, opacity: 0 },
            { scale: 1.2, rotateY: 0, opacity: 1, duration: 2, ease: 'power2.out' }
        );

        // 2. Transaction Lines (Beams of light)
        const beams = ['.beam-1', '.beam-2', '.beam-3', '.beam-4'];
        tl.fromTo(beams,
            { strokeDashoffset: 1000, opacity: 0 },
            { strokeDashoffset: 0, opacity: 1, stagger: 0.2, duration: 2, ease: 'none' },
            0.5
        );

        // 3. Micro-labels popping up as beams pass
        tl.fromTo('.transaction-status',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, stagger: 0.3, duration: 1, ease: 'back.out' },
            1
        );

        // Continuous rotation for aesthetic
        gsap.to(globeRef.current, {
            rotateY: 360,
            duration: 40,
            repeat: -1,
            ease: 'none'
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="globe-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#050a1a] pointer-events-none">
            
            {/* Dark Energy Field Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-blue-600/5 blur-[150px] rounded-full z-0" />

            {/* SVG Globe Construction */}
            <svg 
                ref={globeRef}
                viewBox="0 0 400 400" 
                className="relative z-10 w-[300px] md:w-[700px] h-auto overflow-visible preserve-3d"
            >
                <defs>
                   <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#050a1a" stopOpacity="0" />
                   </radialGradient>
                   <filter id="glow-filter">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                   </filter>
                </defs>

                {/* Globe Aura */}
                <circle cx="200" cy="200" r="180" fill="url(#globe-glow)" />

                {/* Main Latitude/Longitude Lines (Technological Sphere) */}
                <g stroke="#2dd4bf" strokeWidth="0.5" opacity="0.15" fill="none">
                    {[...Array(8)].map((_, i) => (
                      <ellipse key={`lat-${i}`} cx="200" cy="200" rx="180" ry={180 * (i / 8)} />
                    ))}
                    {[...Array(8)].map((_, i) => (
                      <ellipse key={`lon-${i}`} cx="200" cy="200" rx={180 * (i / 8)} ry="180" />
                    ))}
                </g>

                {/* Dynamic Transaction Beams (Arcs) */}
                <g fill="none" strokeWidth="2" filter="url(#glow-filter)" strokeDasharray="1000">
                    <path className="beam-1" d="M120 120 Q200 80 280 120" stroke="#2dd4bf" />
                    <path className="beam-2" d="M100 250 Q200 320 300 250" stroke="#3b82f6" />
                    <path className="beam-3" d="M80 180 Q200 220 320 180" stroke="#0ea5e9" />
                    <path className="beam-4" d="M200 50 Q120 200 200 350" stroke="#2dd4bf" />
                </g>

                {/* Nodes (Dots) on Global Cities */}
                <g fill="#2dd4bf">
                    <circle cx="120" cy="120" r="3" />
                    <circle cx="280" cy="120" r="3" />
                    <circle cx="100" cy="250" r="3" />
                    <circle cx="300" cy="250" r="3" />
                    <circle cx="200" cy="50" r="3" />
                    <circle cx="200" cy="350" r="3" />
                </g>
            </svg>

            {/* Micro Status Labels */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                <div className="transaction-status absolute top-[25%] left-[20%] glass px-4 py-2 rounded-full border border-teal-500/30 text-[10px] text-teal-300 font-bold uppercase tracking-widest shadow-lg">New Order: UK</div>
                <div className="transaction-status absolute top-[65%] right-[15%] glass px-4 py-2 rounded-full border border-blue-500/30 text-[10px] text-blue-300 font-bold uppercase tracking-widest shadow-lg">Shipment: USA</div>
                <div className="transaction-status absolute bottom-[20%] left-[25%] glass px-4 py-2 rounded-full border border-teal-500/30 text-[10px] text-teal-300 font-bold uppercase tracking-widest shadow-lg">Payment Confirmed</div>
            </div>

            {/* Labels Background */}
            <div className="absolute top-[10%] left-[5%] text-[10vw] font-black italic text-teal-500/5 uppercase select-none tracking-tighter">GLOBAL</div>
            <div className="absolute bottom-[10%] right-[5%] text-[10vw] font-black italic text-blue-500/5 uppercase select-none tracking-tighter">SUCCESS</div>

        </div>
    );
};
