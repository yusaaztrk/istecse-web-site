import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const kotlinSnippets = [
  'val x = 5',
  'fun main()',
  'data class User',
  'suspend fun',
  'composable',
  'Modifier.fill()',
  'viewModelScope',
  'LiveData',
  'Flow',
  'coroutines',
  'hilt',
  'retrofit',
  'room',
  'serialization'
];

export const AndroidRobot = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const robotFillRef = useRef<SVGPathElement>(null);
    const codeParticlesRef = useRef<HTMLDivElement>(null);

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

        // 1. Particle rain (Kotlin code)
        const snippets = Array.from({ length: 40 });
        snippets.forEach((_, i) => {
            const el = document.createElement('div');
            el.innerText = kotlinSnippets[Math.floor(Math.random() * kotlinSnippets.length)];
            el.className = 'absolute text-[10px] font-mono text-[#3DDC84]/40 whitespace-nowrap opacity-0';
            el.style.left = `${Math.random() * 100}%`;
            el.style.top = `-20px`;
            codeParticlesRef.current?.appendChild(el);

            tl.to(el, {
                y: window.innerHeight * 0.8,
                opacity: 0.8,
                rotation: 'random(-45, 45)',
                duration: 'random(0.5, 1.5)',
                ease: 'none',
                repeat: 2,
                yoyo: false
            }, Math.random() * 2);
        });

        // 2. Robot Fill-up effect
        tl.fromTo(robotFillRef.current,
            { strokeDasharray: 2000, strokeDashoffset: 2000, fill: 'transparent' },
            { strokeDashoffset: 0, fill: '#3DDC84', duration: 2, ease: 'power2.inOut', filter: 'drop-shadow(0 0 15px rgba(61, 220, 132, 0.6))' },
            0.5
        );

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="android-robot-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-black pointer-events-none">
            {/* Code Particle Container */}
            <div ref={codeParticlesRef} className="absolute inset-0 z-0" />

            {/* Android Robot SVG (Lowered z-index to stay behind text) */}
            <div className="relative z-0 w-[300px] md:w-[450px]">
                <svg viewBox="0 0 24 24" className="w-full h-full">
                    <path
                        ref={robotFillRef}
                        className="android-robot-path"
                        fill="none"
                        stroke="#3DDC84"
                        strokeWidth="0.5"
                        d="M17.52 11c1.33 0 2.41 1.08 2.41 2.41v5.18c0 1.33-1.08 2.41-2.41 2.41h-.52v2c0 .55-.45 1-1 1s-1-.45-1-1v-2H9v2c0 .55-.45 1-1 1s-1-.45-1-1v-2h-.52C5.15 21 4 19.92 4 18.59v-5.18c0-1.33 1.08-2.41 2.41-2.41h11.11zM12 2C8.69 2 6 4.69 6 8v2h12V8c0-3.31-2.69-6-6-6zm3.5 1s.3.06.41.2c.11.14.09.33-.03.5l-1.38 2.3c.64.49 1.18 1.11 1.57 1.83l1.83-1.06c.15-.08.35-.06.48.07.12.12.14.33.06.48l-1.83 1.05c.29.68.44 1.41.44 2.13h1c.55 0 1 .45 1 1s-.45 1-1 1h-1v5.18c0 .23-.19.41-.41.41h-.09c-.23 0-.41-.19-.41-.41V13c0-.55-.45-1-1-1H7.5c-.55 0-1 .45-1 1v5.18c0 .23-.19.41-.41.41h-.09c-.23 0-.41-.19-.41-.41V13c0-.72.15-1.45.44-2.13L4.2 9.82a.401.401 0 0 1-.12-.48c.08-.15.28-.21.43-.13l1.83 1.05C6.73 9.44 7.27 8.82 7.91 8.33L6.53 6.03c-.12-.17-.14-.36-.03-.5.11-.14.31-.2.41-.2s.3.06.41.2L8.7 7.83C9.64 7.3 10.77 7 12 7s2.36.3 3.3.83l1.37-2.3c.11-.14.24-.2.41-.2s.3.06.42.2zM9 14.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm6 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"
                    />
                </svg>
            </div>

            {/* Glowing background behind robot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#3DDC84]/10 blur-[100px] rounded-full animate-pulse-slow z-0" />
        </div>
    );
};
