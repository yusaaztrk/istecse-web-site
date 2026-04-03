import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const BusinessCard3D = () => {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Simple continuous floating independent of scroll
        gsap.to(cardRef.current, {
            y: '+=25',
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });

        // Slight static tilt
        gsap.set(cardRef.current, { rotateX: 10, rotateY: -10 });
    }, []);

    return (
        <div className="card-3d-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-transparent perspective-1000 pointer-events-none">
            
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-yellow-500/5 blur-[150px] rounded-full z-0" />

            {/* 3D Card Container (Rotation handled by Parent) */}
            <div 
                id="main-3d-card"
                ref={cardRef}
                className="relative w-[350px] md:w-[600px] aspect-[1.75/1] preserve-3d transition-shadow duration-500 shadow-[0_50px_100px_rgba(0,0,0,0.8)]"
            >
                {/* FRONT FACE */}
                <div className="absolute inset-0 backface-hidden rounded-[30px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex flex-col items-center justify-center p-12 ring-2 ring-white/5">
                   {/* Logo Spotlight */}
                   <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b87333] flex items-center justify-center glow-gold-soft rotate-[45deg] shadow-2xl">
                      <div className="w-12 h-12 border-2 border-white/30 rounded-lg -rotate-[45deg]" />
                   </div>
                   <h2 className="text-4xl font-black tracking-[0.3em] text-[#d4af37] uppercase italic drop-shadow-lg">ISTECSE</h2>
                   <div className="mt-8 text-white/20 text-[10px] uppercase tracking-[0.5em] font-light">KURUMSAL ÇÖZÜMLER</div>
                   
                   {/* Texture Overlay */}
                   <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
                </div>

                {/* BACK FACE (Rotated 180deg) */}
                <div className="absolute inset-0 backface-hidden rounded-[30px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] flex flex-col justify-between p-12 rotate-y-180 ring-2 ring-white/5">
                   <div className="flex justify-between items-start">
                      <div className="space-y-1">
                         <div className="text-2xl font-bold text-[#d4af37] tracking-tight">Rabia Nur Akdemir</div>
                         <div className="text-[10px] text-white/40 uppercase tracking-widest font-light">Kurucu & Kreatif Direktör</div>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 flex items-center justify-center border border-[#d4af37]/20">
                         <div className="w-4 h-4 border-2 border-[#d4af37]" />
                      </div>
                   </div>

                   <div className="space-y-4">
                      <div className="text-sm text-white/70 font-light flex items-center gap-4">
                         <span className="w-1 h-1 rounded-full bg-[#d4af37]" />
                         +90 (555) 000 00 00
                      </div>
                      <div className="text-sm text-white/70 font-light flex items-center gap-4">
                         <span className="w-1 h-1 rounded-full bg-[#d4af37]" />
                         hello@istecse.com
                      </div>
                      <div className="text-sm text-white/70 font-light flex items-center gap-4">
                         <span className="w-1 h-1 rounded-full bg-[#d4af37]" />
                         www.istecse.com
                      </div>
                   </div>

                   <div className="flex justify-end opacity-20">
                      <div className="text-[8px] uppercase tracking-[0.4em] font-bold">Designed for Excellence</div>
                   </div>

                   {/* Texture Overlay */}
                   <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
                </div>
            </div>

            {/* Floating Labels */}
            <div id="label-doku" className="absolute top-[15%] left-[5%] text-[10vw] font-black italic text-white/5 uppercase select-none">EŞSİZ DOKU</div>
            <div id="label-etki" className="absolute bottom-[15%] right-[5%] text-[10vw] font-black italic text-[#d4af37]/5 uppercase select-none">KALICI ETKİ</div>
        </div>
    );
};
