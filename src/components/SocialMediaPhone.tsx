import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Twitter, Facebook, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const SocialMediaPhone = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const phoneRef = useRef<HTMLDivElement>(null);
    const screenRef = useRef<HTMLDivElement>(null);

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

        // 1. Initial State: Phone Entrance
        tl.fromTo(phoneRef.current,
            { scale: 0.5, rotateY: -45, y: 100, opacity: 0 },
            { scale: 1, rotateY: 10, y: 0, opacity: 1, duration: 2, ease: 'power2.out' }
        );

        // 2. Screen Content "Swiping" / Changing
        // Initially Instagram
        tl.to(screenRef.current, { backgroundColor: '#E1306C', duration: 1 }, 0.5);

        // Switch to TikTok (Black/Teal)
        tl.to(screenRef.current, { backgroundColor: '#000000', duration: 1 }, 1.2);
        tl.to(phoneRef.current, { rotateY: -10, duration: 1 }, 1.2);

        // Switch to X / Twitter (Dark Blue)
        tl.to(screenRef.current, { backgroundColor: '#1DA1F2', duration: 1 }, 1.8);
        tl.to(phoneRef.current, { rotateY: 0, scale: 1.2, duration: 1 }, 1.8);

        // Floating Icons Animation
        const icons = ['.floating-icon'];
        tl.fromTo(icons, 
            { opacity: 0, y: 50, scale: 0 },
            { opacity: 1, y: 0, scale: 1, stagger: 0.2, duration: 1.5, ease: 'back.out(1.7)' },
            0.5
        );

        // Continuous Floating
        gsap.to(phoneRef.current, {
            y: '+=15',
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
        <div ref={containerRef} className="social-phone-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a] perspective-1000 pointer-events-none">
            
            {/* Ambient Platform Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-pink-500/5 blur-[150px] rounded-full z-0" />

            {/* Floating Icons */}
            <div className="absolute inset-0 z-20 pointer-events-none">
                <div className="floating-icon absolute top-[20%] left-[25%] bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] p-4 rounded-2xl shadow-xl rotate-12">
                   <Instagram className="text-white" size={32} />
                </div>
                <div className="floating-icon absolute bottom-[25%] right-[20%] bg-[#1DA1F2] p-4 rounded-2xl shadow-xl -rotate-12">
                   <Twitter className="text-white" size={32} />
                </div>
                <div className="floating-icon absolute top-[30%] right-[30%] bg-[#4267B2] p-4 rounded-2xl shadow-xl rotate-6">
                   <Facebook className="text-white" size={32} />
                </div>
                <div className="floating-icon absolute bottom-[35%] left-[20%] bg-[#25D366] p-4 rounded-2xl shadow-xl -rotate-6">
                   <MessageCircle className="text-white" size={32} />
                </div>
            </div>

            {/* 3D Phone Frame */}
            <div 
                ref={phoneRef}
                className="relative w-[280px] h-[550px] md:w-[320px] md:h-[650px] bg-[#111] rounded-[50px] border-[8px] border-[#222] shadow-[0_50px_100px_rgba(0,0,0,0.8)] preserve-3d p-2"
            >
                {/* Speaker/Camera area */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#050505] rounded-full z-30 flex items-center justify-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-blue-900/50" />
                    <div className="w-10 h-1 rounded-full bg-white/5" />
                </div>

                {/* Screen Content */}
                <div 
                    ref={screenRef} 
                    className="w-full h-full rounded-[40px] overflow-hidden flex flex-col items-center justify-center relative transition-colors duration-700"
                >
                    <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
                    
                    {/* Simulated App Elements */}
                    <div className="relative z-10 flex flex-col items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center animate-pulse">
                            <Instagram className="text-white" size={32} />
                        </div>
                        <div className="space-y-2 text-center">
                            <div className="w-24 h-2 bg-white/20 rounded-full" />
                            <div className="w-16 h-2 bg-white/10 rounded-full mx-auto" />
                        </div>
                    </div>

                    {/* Bottom Indicator */}
                    <div className="absolute bottom-4 w-32 h-1 bg-white/20 rounded-full" />
                </div>
            </div>

            {/* Floating Strategy Text */}
            <div className="absolute top-[10%] left-[5%] text-[10vw] font-black italic text-pink-500/5 uppercase select-none tracking-tighter">VIRAL</div>
            <div className="absolute bottom-[10%] right-[5%] text-[10vw] font-black italic text-blue-500/5 uppercase select-none tracking-tighter">GROWTH</div>

        </div>
    );
};
