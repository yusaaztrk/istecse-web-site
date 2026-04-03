import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const SearchAscent = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const searchBarRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const resultRef = useRef<HTMLDivElement>(null);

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

        // 1. Initial State: Search Bar Fade In
        tl.fromTo(searchBarRef.current,
            { scale: 0.8, y: 100, opacity: 0, filter: 'blur(10px)' },
            { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' }
        );

        // 2. Typing Animation Simulation
        const fullText = "En İyi Yazılım Stüdyosu";
        tl.to(textRef.current, {
           duration: 2,
           onUpdate: function() {
              const progress = this.progress();
              const letters = Math.floor(progress * fullText.length);
              if (textRef.current) textRef.current.innerText = fullText.substring(0, letters) + (letters < fullText.length ? "|" : "");
           }
        }, 1);

        // 3. Search Bar "Ascent" and Reveal
        tl.to(searchBarRef.current, {
            y: -200,
            scale: 0.9,
            opacity: 0.5,
            filter: 'blur(20px)',
            duration: 1,
            ease: 'power2.in'
        }, 3);

        tl.fromTo(resultRef.current,
            { scale: 0.5, y: 300, opacity: 0, filter: 'blur(30px)' },
            { scale: 1.5, y: -50, opacity: 1, filter: 'blur(0px)', duration: 2, ease: 'back.out(1.2)' },
            3.5
        );

        // Ambient floating of the result
        gsap.to(resultRef.current, {
           y: '+=20',
           duration: 3,
           repeat: -1,
           yoyo: true,
           ease: 'sine.inOut'
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="search-ascent-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#080808] pointer-events-none">
            
            {/* Ambient Background Glow (Gold) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-yellow-500/5 blur-[150px] rounded-full z-0" />

            {/* 3D Search Bar Container */}
            <div 
                ref={searchBarRef}
                className="relative z-10 w-[90%] max-w-[600px] bg-white/5 border border-white/10 backdrop-blur-3xl rounded-full px-8 py-6 flex items-center gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-yellow-500/20"
            >
                <Search className="text-yellow-500" size={32} />
                <div ref={textRef} className="text-2xl md:text-3xl font-light text-white/50 font-mono">|</div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-yellow-500/5 blur-xl rounded-full -z-10" />
            </div>

            {/* Rising Result Layer (#1 SPOT) */}
            <div 
                ref={resultRef}
                className="absolute z-20 flex flex-col items-center text-center space-y-4"
            >
                <div className="text-yellow-500 text-[10px] font-black uppercase tracking-[1em] mb-4">Arama Sonucu #1</div>
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 bg-clip-text text-transparent text-5xl md:text-7xl font-black italic tracking-tighter drop-shadow-[0_0_50px_rgba(250,204,21,0.5)]">
                   ISTECSE
                </div>
                <div className="flex gap-2">
                   {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-500 text-xl">★</span>
                   ))}
                </div>
                <div className="text-white/40 text-xs font-light uppercase tracking-widest mt-4">Dijitalde En Teperdesiniz</div>
            </div>

             {/* Background Labels (Turkish) */}
             <div className="absolute top-[10%] right-[10%] text-[12vw] font-black italic text-yellow-500/5 uppercase select-none tracking-tighter">ZİRVE</div>
             <div className="absolute bottom-[10%] left-[10%] text-[12vw] font-black italic text-white/5 uppercase select-none tracking-tighter">GÖRÜNÜR</div>

        </div>
    );
};
