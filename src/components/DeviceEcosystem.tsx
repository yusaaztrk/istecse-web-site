import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Smartphone, Watch, Tv, Tablet as TabletIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const DeviceEcosystem = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const devicesRef = useRef<(HTMLDivElement | null)[]>([]);

    const devices = [
        { icon: Watch, label: "WearOS", size: "w-20 h-20", pos: { top: '10%', left: '15%' } },
        { icon: Smartphone, label: "Mobile", size: "w-32 h-56", pos: { top: '50%', left: '10%' } },
        { icon: TabletIcon, label: "Tablet", size: "w-48 h-64", pos: { top: '20%', right: '15%' } },
        { icon: Tv, label: "Android TV", size: "w-72 h-44", pos: { bottom: '15%', right: '10%' } },
    ];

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

        // 1. Initial Float & Move to Centers
        devicesRef.current.forEach((device, i) => {
            if (!device) return;
            
            tl.fromTo(device, 
                { opacity: 0, scale: 0.5, x: i % 2 === 0 ? -200 : 200, y: i < 2 ? -200 : 200 },
                { 
                  opacity: 1, 
                  scale: 1, 
                  x: 0, 
                  y: 0, 
                  left: '50%', 
                  top: '50%',
                  xPercent: -50,
                  yPercent: -50,
                  duration: 2,
                  stagger: 0.2
                }, 
                0
            );

            // Add a glow effect when they center
            tl.to(device, {
                boxShadow: '0 0 40px rgba(61, 220, 132, 0.4)',
                borderColor: '#3DDC84',
                duration: 0.5
            }, 1.5);
        });

        // 2. Scale up the whole group
        tl.to(devicesRef.current, {
            scale: 1.1,
            duration: 1
        }, 1.8);

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="device-ecosystem-wrapper relative h-screen w-full flex items-center justify-center overflow-hidden bg-black pointer-events-none">
            {/* Devices Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[#3DDC84]/5 blur-[150px] rounded-full z-0" />

            {/* Individual Devices */}
            {devices.map((device, i) => {
                const Icon = device.icon;
                return (
                    <div
                        key={i}
                        ref={el => devicesRef.current[i] = el}
                        className={`absolute ${device.size} bg-[#111] border border-white/10 rounded-2xl flex flex-col items-center justify-center p-4 transition-colors duration-500 z-10 shadow-2xl`}
                        style={{ ...device.pos }}
                    >
                        <div className="flex-1 flex items-center justify-center">
                            <Icon size={32} className="text-[#3DDC84] animate-pulse" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-tighter text-white/30">{device.label}</span>
                    </div>
                );
            })}
        </div>
    );
};
