import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Brochure3D = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const brochureRef = useRef<HTMLDivElement>(null);
    const leftPanelRef = useRef<HTMLDivElement>(null);
    const rightPanelRef = useRef<HTMLDivElement>(null);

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

        // 1. Initial State: Folded Tri-fold (Small, centered)
        gsap.set(leftPanelRef.current, { rotateY: 170, transformOrigin: 'right center' });
        gsap.set(rightPanelRef.current, { rotateY: -170, transformOrigin: 'left center' });
        gsap.set(brochureRef.current, { perspective: 2000, scale: 0.8, rotateX: 10 });

        // 2. Unfolding Sequence
        // Open Left Panel
        tl.to(leftPanelRef.current, {
            rotateY: 0,
            duration: 1.5,
            ease: 'power2.inOut'
        });

        // Open Right Panel
        tl.to(rightPanelRef.current, {
            rotateY: 0,
            duration: 1.5,
            ease: 'power2.inOut'
        }, 0.5);

        // Zoom in and straighten
        tl.to(brochureRef.current, {
            scale: 1,
            rotateX: 0,
            duration: 1,
            ease: 'power2.out'
        }, 1);

        // Pop-out elements inside the brochure
        tl.fromTo('.pop-out-content', 
            { translateZ: 0, opacity: 0, scale: 0.8 },
            { translateZ: 100, opacity: 1, scale: 1, stagger: 0.1, duration: 1, ease: 'back.out(1.7)' },
            1.5
        );

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="brochure-3d-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a] pointer-events-none">
            
            {/* Ambient Background Glow (Teal/Silver Mix) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-teal-500/5 blur-[150px] rounded-full z-0" />

            {/* 3D Brochure Container */}
            <div 
                ref={brochureRef}
                className="relative flex w-[280px] md:w-[900px] h-[400px] md:h-[600px] preserve-3d"
            >
                {/* LEFT PANEL (Unfolds Leftward) */}
                <div 
                    ref={leftPanelRef}
                    className="flex-1 h-full bg-gradient-to-br from-[#1a1a1a] to-[#222] border-r border-white/5 p-8 flex flex-col justify-between preserve-3d shadow-2xl relative z-10"
                >
                   <div className="pop-out-content space-y-4">
                      <div className="w-12 h-1 rounded-full bg-teal-500" />
                      <div className="text-xl font-bold text-white/80">01 / VİZYON</div>
                      <div className="text-xs text-white/30 font-light leading-relaxed">Sizi zirveye ulaştıran stratejileri en şık mizanpajlarla kurumsal kimliğinize mühürlüyoruz.</div>
                   </div>
                   <div className="w-full h-32 bg-white/5 rounded-xl border border-white/10 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-transparent" />
                   </div>
                </div>

                {/* CENTER PANEL (Static) */}
                <div className="flex-1 h-full bg-gradient-to-b from-[#111] to-[#0a0a0a] border-x border-white/5 p-8 flex flex-col items-center justify-center relative z-20 shadow-2xl">
                   <div className="pop-out-content flex flex-col items-center text-center space-y-6">
                      <div className="w-20 h-20 rounded-full bg-teal-500 flex items-center justify-center glow-teal shadow-xl">
                         <div className="w-10 h-10 border-2 border-white/30 rounded" />
                      </div>
                      <h2 className="text-3xl font-black tracking-widest text-white uppercase italic">ISTECSE</h2>
                      <div className="text-[10px] text-teal-400 font-bold uppercase tracking-[0.5em]">BROCHURE DESIGN</div>
                   </div>
                   
                   {/* Grid patterns */}
                   <div className="absolute inset-x-8 bottom-8 h-px bg-white/10" />
                   <div className="absolute inset-y-8 right-8 w-px bg-white/10" />
                </div>

                {/* RIGHT PANEL (Unfolds Rightward) */}
                <div 
                    ref={rightPanelRef}
                    className="flex-1 h-full bg-gradient-to-bl from-[#1a1a1a] to-[#222] border-l border-white/5 p-8 flex flex-col justify-between preserve-3d shadow-2xl relative z-10"
                >
                   <div className="w-full h-32 bg-white/5 rounded-xl border border-white/10 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-transparent" />
                   </div>
                   <div className="pop-out-content space-y-4 text-right">
                      <div className="w-12 h-1 rounded-full bg-teal-500 ml-auto" />
                      <div className="text-xl font-bold text-white/80">02 / AKIŞ</div>
                      <div className="text-xs text-white/30 font-light leading-relaxed">Pürüzsüz geçişler ve profesyonel tipografi ile mesajınızı doğrudan hedefe ulaştırıyoruz.</div>
                   </div>
                </div>

                {/* Global texture overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-30" />
            </div>

             {/* Background Labels */}
             <div className="absolute top-[10%] right-[5%] text-[12vw] font-black italic text-teal-500/5 uppercase select-none tracking-tighter">LAYOUT</div>
             <div className="absolute bottom-[10%] left-[5%] text-[12vw] font-black italic text-white/5 uppercase select-none tracking-tighter">STORY</div>

        </div>
    );
};
