import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rocket, AppWindow, Smartphone, Globe, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Launchpad = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const rocketRef = useRef<HTMLDivElement>(null);
    const starsRef = useRef<HTMLDivElement>(null);
    const flameRef = useRef<HTMLDivElement>(null);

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

        // 1. Launch Control Dashboard fade out
        tl.to('.launch-dash', { opacity: 0, y: -50, duration: 0.5 });

        // 2. Rocket Launch (Orange Flames)
        tl.fromTo(flameRef.current, 
            { opacity: 0, scaleY: 0 },
            { opacity: 1, scaleY: 2, duration: 1, ease: 'power2.in' },
            0.5
        );

        tl.to(rocketRef.current, {
            y: -window.innerHeight * 0.6,
            scale: 1.5,
            duration: 2,
            ease: 'power2.inOut'
        }, 0.5);

        // 3. Stars orbit fade in as background gets darker
        tl.to(starsRef.current, { opacity: 1, duration: 1 }, 1);

        // 4. App Store & Play Store logos Orbiting
        tl.fromTo(['.store-apple', '.store-google'],
            { opacity: 0, scale: 0, rotate: -180 },
            { opacity: 1, scale: 1, rotate: 0, duration: 1.5, stagger: 0.2 },
            1.5
        );

        // Floating animation for orbiters
        gsap.to(['.store-apple', '.store-google'], {
            y: 'random(-10, 10)',
            x: 'random(-10, 10)',
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="launchpad-wrapper relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#050505] pointer-events-none">
            
            {/* Starry Night Background (Initially Hidden) */}
            <div ref={starsRef} className="absolute inset-0 z-0 opacity-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat">
                <div className="absolute inset-0 bg-gradient-to-b from-[#000d1a] to-black opacity-90" />
                {Array.from({ length: 50 }).map((_, i) => (
                    <div 
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                        style={{ 
                            top: `${Math.random() * 100}%`, 
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 2}s`
                        }}
                    />
                ))}
            </div>

            {/* Launch Dashboard (Initial State) */}
            <div className="launch-dash relative z-20 text-center space-y-6">
                <div className="inline-flex space-x-4">
                    <div className="px-4 py-1 rounded-full bg-orange-500/20 border border-orange-500/50 text-orange-500 text-[10px] uppercase font-bold tracking-widest animate-pulse">Ready to Launch</div>
                    <div className="px-4 py-1 rounded-full bg-green-500/20 border border-green-500/50 text-green-500 text-[10px] uppercase font-bold tracking-widest">Systems Nominal</div>
                </div>
                <div className="text-white/20 font-mono text-xs max-w-sm mx-auto space-y-1">
                    <div>[LOG]: Bundling application... DONE</div>
                    <div>[LOG]: Code signing... VERIFIED</div>
                    <div>[LOG]: API checks... OK</div>
                </div>
            </div>

            {/* The Rocket (App Icon) */}
            <div ref={rocketRef} className="relative z-30 mt-20">
                <div className="w-32 h-32 bg-white/5 backdrop-blur-3xl border-2 border-orange-500 rounded-[30px] flex items-center justify-center glow-orange shadow-2xl relative">
                    <Rocket size={64} className="text-orange-500" />
                    
                    {/* Flames */}
                    <div ref={flameRef} className="absolute top-[90%] left-1/2 -translate-x-1/2 w-12 h-20 bg-gradient-to-b from-orange-500 to-transparent blur-xl opacity-0 transform-origin-top" />
                </div>
            </div>

            {/* Orbiting Store Icons */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none z-40">
                {/* App Store (Apple) */}
                <div className="store-apple absolute left-0 top-[20%] w-20 h-20 bg-blue-600 rounded-2xl border border-white/20 flex items-center justify-center shadow-2xl scale-0">
                    <AppWindow size={32} className="text-white" />
                    <div className="absolute -bottom-10 whitespace-nowrap text-[10px] font-bold text-blue-400 uppercase tracking-widest">App Store</div>
                </div>
                
                {/* Play Store (Google) */}
                <div className="store-google absolute right-0 bottom-[20%] w-20 h-20 bg-[#34A853] rounded-2xl border border-white/20 flex items-center justify-center shadow-2xl scale-0">
                    <Smartphone size={32} className="text-white" />
                    <div className="absolute -bottom-10 whitespace-nowrap text-[10px] font-bold text-[#34A853] uppercase tracking-widest">Play Store</div>
                </div>
            </div>

            {/* Orbit paths */}
            <div className="absolute w-[500px] h-[500px] border border-white/5 rounded-full opacity-10" />
            <div className="absolute w-[700px] h-[700px] border border-white/5 rounded-full opacity-10 rotate-45" />

        </div>
    );
};
