import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Smartphone, Laptop, Smartphone as AndroidIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const SynergyCore = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const coreRef = useRef<HTMLDivElement>(null);
    const lineRightRef = useRef<SVGLineElement>(null);
    const lineLeftRef = useRef<SVGLineElement>(null);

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

        // 1. Core Pulsing Init
        tl.fromTo(coreRef.current, 
            { scale: 0.5, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1 }
        );

        // 2. Lines Extrude (Left to iPhone, Right to Android)
        tl.fromTo([lineRightRef.current, lineLeftRef.current],
            { strokeDasharray: 1000, strokeDashoffset: 1000 },
            { strokeDashoffset: 0, duration: 2 },
            0.5
        );

        // 3. Devices Fade In
        tl.fromTo(['.device-left', '.device-right'],
            { opacity: 0, x: (i) => i === 0 ? -100 : 100, scale: 0.8 },
            { opacity: 1, x: 0, scale: 1, duration: 1.5, stagger: 0.2 },
            1
        );

        // 4. Code Synchronization (Fill both devices)
        tl.to(['.device-left', '.device-right'], {
            backgroundColor: 'rgba(0, 210, 255, 0.1)',
            boxShadow: '0 0 50px rgba(0, 210, 255, 0.4)',
            borderColor: '#00D2FF',
            duration: 1
        }, 2);

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="synergy-core-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-black pointer-events-none">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-[#00D2FF]/5 blur-[150px] rounded-full z-0" />

            {/* SVG Lines */}
            <svg className="absolute inset-0 w-full h-full z-10">
                <line
                    ref={lineLeftRef}
                    x1="50%" y1="50%" x2="25%" y2="50%"
                    stroke="#00D2FF" strokeWidth="2" strokeDasharray="10"
                    className="opacity-40"
                />
                <line
                    ref={lineRightRef}
                    x1="50%" y1="50%" x2="75%" y2="50%"
                    stroke="#00D2FF" strokeWidth="2" strokeDasharray="10"
                    className="opacity-40"
                />
            </svg>

            {/* The Core */}
            <div 
                ref={coreRef}
                className="relative z-20 w-32 h-32 bg-white/5 backdrop-blur-3xl border-2 border-[#00D2FF] rounded-full flex items-center justify-center glow-turquoise animate-pulse"
            >
                <div className="w-16 h-16 bg-[#00D2FF] rounded-full blur-xl opacity-50" />
                <Laptop size={48} className="text-[#00D2FF] absolute" />
            </div>

            {/* Devices */}
            {/* Left Device (iPhone Style) */}
            <div className="device-left absolute left-[25%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-64 bg-[#111] border border-white/10 rounded-[30px] flex flex-col items-center justify-center z-20 transition-all duration-500 shadow-2xl">
                <div className="w-12 h-4 bg-black rounded-b-lg absolute top-0" />
                <Smartphone size={32} className="text-[#00D2FF] opacity-40" />
                <span className="text-[8px] font-bold uppercase tracking-tighter text-white/20 mt-4">iOS</span>
            </div>

            {/* Right Device (Android Style) */}
            <div className="device-right absolute right-[25%] top-1/2 translate-x-1/2 -translate-y-1/2 w-32 h-64 bg-[#111] border border-white/10 rounded-2xl flex flex-col items-center justify-center z-20 transition-all duration-500 shadow-2xl">
                <AndroidIcon size={32} className="text-[#00D2FF] opacity-40" />
                <span className="text-[8px] font-bold uppercase tracking-tighter text-white/20 mt-4">Android</span>
            </div>
            
            {/* Synchronized Label */}
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center opacity-20">
                <div className="text-4xl font-black italic tracking-[0.5em] text-[#00D2FF] uppercase">SYNERGY</div>
            </div>
        </div>
    );
};
