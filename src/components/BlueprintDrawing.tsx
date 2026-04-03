import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const BlueprintDrawing = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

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

        // Circuit line properties
        const linesCnt = 15;
        const lines: any[] = [];

        for (let i = 0; i < linesCnt; i++) {
            const side = i % 2 === 0 ? 'left' : 'right';
            const color = side === 'left' ? '#00dbc6' : '#00ff41'; // Turquoise vs Matrix Green
            const yStart = (i / linesCnt) * canvas.height;
            
            lines.push({
                side,
                color,
                yStart,
                points: [
                    { x: side === 'left' ? 0 : canvas.width, y: yStart },
                    { x: side === 'left' ? canvas.width * 0.2 : canvas.width * 0.8, y: yStart },
                    { 
                        x: side === 'left' ? canvas.width * 0.35 : canvas.width * 0.65, 
                        y: yStart + (Math.random() - 0.5) * 300 
                    },
                    { x: canvas.width / 2, y: canvas.height / 2 }
                ],
                progress: 0
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            lines.forEach(line => {
                ctx.beginPath();
                ctx.strokeStyle = line.color;
                ctx.lineWidth = 2;
                ctx.lineJoin = 'round';
                ctx.lineCap = 'round';
                ctx.shadowBlur = 15;
                ctx.shadowColor = line.color;

                const segments = line.points.length - 1;
                const totalProgress = line.progress * segments;
                
                ctx.moveTo(line.points[0].x, line.points[0].y);

                for (let i = 1; i <= segments; i++) {
                    const segmentProgress = Math.max(0, Math.min(1, totalProgress - (i - 1)));
                    if (segmentProgress <= 0) break;

                    const prev = line.points[i - 1];
                    const curr = line.points[i];
                    
                    const dx = curr.x - prev.x;
                    const dy = curr.y - prev.y;
                    
                    ctx.lineTo(prev.x + dx * segmentProgress, prev.y + dy * segmentProgress);
                }

                ctx.stroke();

                // Draw a circle at the tip
                const tipIdx = Math.floor(totalProgress);
                if (tipIdx < segments) {
                   const segmentProgress = totalProgress % 1;
                   const prev = line.points[tipIdx];
                   const curr = line.points[tipIdx + 1];
                   if (prev && curr) {
                      const tipX = prev.x + (curr.x - prev.x) * segmentProgress;
                      const tipY = prev.y + (curr.y - prev.y) * segmentProgress;
                      
                      ctx.beginPath();
                      ctx.arc(tipX, tipY, 4, 0, Math.PI * 2);
                      ctx.fillStyle = line.color;
                      ctx.fill();
                   }
                }
            });
        };

        const updateProgress = (self: any) => {
            lines.forEach(line => {
                line.progress = self.progress;
            });
            draw();
        };

        ScrollTrigger.create({
            trigger: containerRef.current,
            start: 'top top',
            end: '+=150%',
            scrub: 1.5,
            onUpdate: updateProgress
        });

        // Initial draw
        draw();

        return () => {
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-none">
            <canvas
                ref={canvasRef}
                className="w-full h-full opacity-60"
            />
        </div>
    );
};
