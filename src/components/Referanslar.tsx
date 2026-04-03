import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const logos = [
    '/src/images/logostilevs.png',
    '/src/images/logohepsilogolu.png',
    '/src/images/logoatalar.png',
    // ... we repeat them to fill the space for the infinite ticker
    '/src/images/logostilevs.png',
    '/src/images/logohepsilogolu.png',
    '/src/images/logoatalar.png',
];

const expandedLogosRow1 = [...logos, ...logos, ...logos];
const expandedLogosRow2 = [...logos, ...logos, ...logos].reverse();

export const Referanslar = () => {
    const row1Ref = useRef<HTMLDivElement>(null);
    const row2Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const row1Elems = row1Ref.current?.children;
        const row2Elems = row2Ref.current?.children;

        if (row1Elems && row2Elems) {
            // Row 1: Right to Left
            gsap.to(row1Ref.current, {
                x: '-33.33%', // Move one full set length
                duration: 20,
                ease: 'none',
                repeat: -1
            });

            // Row 2: Left to Right
            gsap.fromTo(row2Ref.current,
                { x: '-33.33%' },
                {
                    x: '0%',
                    duration: 25,
                    ease: 'none',
                    repeat: -1
                }
            );
        }
    }, []);

    return (
        <section id="referanslar" className="relative py-24 px-6 bg-black overflow-hidden border-t border-white/5">
            {/* Soft Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-turquoise-500/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto mb-16 text-center">
                <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-white uppercase italic leading-none mb-4 opacity-50">
                    REFERANSLARIMIZ
                </h2>
                <p className="text-white/30 text-sm md:text-base font-light tracking-[0.5em] uppercase">Güvenle Yol Aldığımız Markalar</p>
            </div>

            {/* Logo Ticker Container */}
            <div className="space-y-8 md:space-y-12">
                
                {/* Row 1 - Direct flow */}
                <div className="relative overflow-hidden w-full whitespace-nowrap">
                   <div ref={row1Ref} className="inline-block whitespace-nowrap">
                       {expandedLogosRow1.map((logo, i) => (
                           <div 
                             key={i} 
                             className="inline-block px-8 md:px-16"
                           >
                              <img 
                                src={logo} 
                                alt="Referans Logo" 
                                className="h-10 md:h-16 w-auto grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer object-contain"
                              />
                           </div>
                       ))}
                   </div>
                </div>

                {/* Row 2 - Inverse flow */}
                <div className="relative overflow-hidden w-full whitespace-nowrap">
                   <div ref={row2Ref} className="inline-block whitespace-nowrap">
                       {expandedLogosRow2.map((logo, i) => (
                           <div 
                             key={i} 
                             className="inline-block px-8 md:px-16"
                           >
                              <img 
                                src={logo} 
                                alt="Referans Logo" 
                                className="h-10 md:h-16 w-auto grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer object-contain"
                              />
                           </div>
                       ))}
                   </div>
                </div>

            </div>

            {/* Subtle Gradient Overlays for smooth edges */}
            <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
        </section>
    );
};
