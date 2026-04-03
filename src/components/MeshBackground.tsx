import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const MeshBackground = () => {
    const blobsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        blobsRef.current.forEach((blob, i) => {
            if (!blob) return;
            
            gsap.to(blob, {
                x: 'random(-150, 150)',
                y: 'random(-150, 150)',
                scale: 'random(1, 1.8)',
                duration: 'random(10, 20)',
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                delay: i * 2
            });
        });
    }, []);

    const blobs = [
        { color: 'bg-pink-500', size: 'w-[500px] h-[500px]', pos: 'top-[-10%] left-[-10%]' },
        { color: 'bg-purple-600', size: 'w-[600px] h-[600px]', pos: 'top-[20%] right-[-10%]' },
        { color: 'bg-yellow-400', size: 'w-[400px] h-[400px]', pos: 'bottom-[10%] left-[15%]' },
        { color: 'bg-cyan-400', size: 'w-[550px] h-[550px]', pos: 'bottom-[-5%] right-[20%]' },
    ];

    return (
        <div className="absolute inset-0 z-0 overflow-hidden bg-black pointer-events-none">
            {/* Morphing Blobs */}
            {blobs.map((blob, i) => (
                <div
                    key={i}
                    ref={el => blobsRef.current[i] = el}
                    className={`absolute rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-pulse-slow ${blob.color} ${blob.size} ${blob.pos}`}
                />
            ))}
            
            {/* Noise Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
};
