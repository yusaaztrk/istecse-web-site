import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Speedometer = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const scoreRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resize);
        resize();

        let progress = 0;
        const speedLines: any[] = [];
        const lineCount = 50;

        for (let i = 0; i < lineCount; i++) {
            speedLines.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                length: Math.random() * 100 + 50,
                speed: Math.random() * 15 + 5,
                opacity: Math.random() * 0.5
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw Speedometer Gauge (Subtle highlight)
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const radius = 250;
            
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, Math.PI * 0.8, Math.PI * 2.2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 20;
            ctx.lineCap = 'round';
            ctx.stroke();

            // Progress Arc
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * progress));
            const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
            gradient.addColorStop(0, '#ff4b2b'); // Red
            gradient.addColorStop(0.5, '#f9d423'); // Yellow
            gradient.addColorStop(1, '#00ff41'); // Green
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 20;
            ctx.shadowBlur = 15;
            ctx.shadowColor = progress > 0.8 ? '#00ff41' : '#f9d423';
            ctx.stroke();
            ctx.shadowBlur = 0;

            // Needle
            const angle = Math.PI * (0.8 + 1.4 * progress);
            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.moveTo(0, -10);
            ctx.lineTo(radius - 30, 0);
            ctx.lineTo(0, 10);
            ctx.fillStyle = '#fff';
            ctx.fill();
            ctx.restore();

            // Speed Lines (Visible when progress > 0.5)
            if (progress > 0.4) {
               ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
               ctx.lineWidth = 1;
               const speedFactor = (progress - 0.4) * 2;
               
               speedLines.forEach(line => {
                   ctx.beginPath();
                   ctx.globalAlpha = line.opacity * speedFactor;
                   ctx.moveTo(line.x, line.y);
                   ctx.lineTo(line.x + line.length * speedFactor, line.y);
                   ctx.stroke();
                   
                   line.x += line.speed * speedFactor * 2;
                   if (line.x > canvas.width) {
                       line.x = -line.length;
                       line.y = Math.random() * canvas.height;
                   }
               });
               ctx.globalAlpha = 1.0;
            }
        };

        const updateProgress = (self: any) => {
            progress = self.progress;
            if (scoreRef.current) {
                scoreRef.current.innerText = Math.round(progress * 100).toString();
            }
            draw();
        };

        ScrollTrigger.create({
            trigger: containerRef.current,
            start: 'top top',
            end: '+=150%',
            scrub: 1,
            onUpdate: updateProgress
        });

        const animate = () => {
            draw();
            requestAnimationFrame(animate);
        };
        const frame = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 z-0 bg-black overflow-hidden pointer-events-none">
            <canvas
                ref={canvasRef}
                className="w-full h-full"
            />
            
            {/* Score Text in Center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mt-20">
                <div ref={scoreRef} className="text-9xl font-black text-white italic tracking-tighter drop-shadow-2xl">0</div>
                <div className="text-xl font-bold uppercase tracking-[1em] text-white/40 -mt-4 ml-[1em]">Performance Score</div>
            </div>
        </div>
    );
};
