import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const screens = [
  {
    title: "Seamless Design",
    color: "bg-gradient-to-br from-[#8E2DE2] to-[#4A00E0]",
    content: "UI UX"
  },
  {
    title: "Native Performance",
    color: "bg-gradient-to-br from-[#f12711] to-[#f5af19]",
    content: "Swift"
  },
  {
    title: "Secure Apps",
    color: "bg-gradient-to-br from-[#00c6ff] to-[#0072ff]",
    content: "Privacy"
  }
];

export const IPhoneFrame = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const screenRef = useRef<HTMLDivElement>(null);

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

        // Rotate iPhone slightly on scroll
        tl.to('.iphone-outer', {
            rotateY: 20,
            rotateX: 5,
            duration: 2,
            ease: 'none'
        }, 0);

        // Slide the screens inside
        tl.to(screenRef.current, {
            yPercent: -66.666, // 3 screens, so slide up
            duration: 2,
            ease: 'none'
        }, 0);

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden pointer-events-none perspective-2000">
            {/* Soft Background Gradients */}
            <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] bg-purple-500/20 blur-[120px] rounded-full animate-pulse-slow" />
            <div className="absolute bottom-[10%] right-[20%] w-[40vw] h-[40vw] bg-blue-500/20 blur-[120px] rounded-full animate-pulse-slow delay-1000" />

            {/* iPhone Frame */}
            <div className="iphone-outer relative w-[300px] h-[600px] bg-[#1a1a1a] rounded-[50px] border-[8px] border-[#333] shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden">
                {/* Speaker/Sensors */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-30 flex items-center justify-center">
                    <div className="w-10 h-1 bg-[#111] rounded-full" />
                </div>

                {/* Inner Screen Content Holder */}
                <div className="absolute inset-0 z-10 bg-black">
                    <div ref={screenRef} className="h-[300%] flex flex-col">
                        {screens.map((screen, i) => (
                            <div key={i} className={`h-1/3 w-full flex flex-col items-center justify-center ${screen.color} p-8 text-center`}>
                                <div className="text-white/20 text-8xl font-black mb-4 uppercase">{screen.content}</div>
                                <h3 className="text-2xl font-bold text-white tracking-widest uppercase">{screen.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Glass Overlap Effect */}
                <div className="absolute inset-0 z-20 pointer-events-none shadow-[inset_0_0_50px_rgba(255,255,255,0.05)] border border-white/5 rounded-[42px]" />
            </div>

            {/* Floating Labels around iPhone */}
            <div className="absolute top-[20%] left-[10%] opacity-20 text-9xl font-black italic select-none">IPHONE</div>
            <div className="absolute bottom-[20%] right-[10%] opacity-20 text-9xl font-black italic select-none">SWIFT</div>
        </div>
    );
};
