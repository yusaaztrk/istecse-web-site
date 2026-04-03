import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cloud, Database, ShoppingCart, Mail, Share2, Globe, Shield, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const nodes = [
    { icon: Cloud, label: "AWS", x: 15, y: 20 },
    { icon: ShoppingCart, label: "Stripe", x: 80, y: 15 },
    { icon: Database, label: "PostgreSQL", x: 20, y: 75 },
    { icon: Mail, label: "SendGrid", x: 85, y: 70 },
    { icon: Globe, label: "CDN", x: 50, y: 10 },
    { icon: Shield, label: "Auth0", x: 10, y: 50 },
    { icon: Zap, label: "Webhooks", x: 90, y: 40 },
];

export const NeuralMap = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const centerRef = useRef<HTMLDivElement>(null);
    const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
    const lineRefs = useRef<(SVGLineElement | null)[]>([]);

    useEffect(() => {
        // Animation for connecting lines based on scroll
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=150%',
                scrub: 1
            }
        });

        lineRefs.current.forEach((line, i) => {
            if (!line) return;
            // Draw lines from center to nodes
            tl.fromTo(line, 
                { strokeDasharray: 1000, strokeDashoffset: 1000 },
                { strokeDashoffset: 0, duration: 1 },
                i * 0.1
            );
            
            // Light up the node when line reaches it
            if (nodeRefs.current[i]) {
                tl.fromTo(nodeRefs.current[i],
                    { opacity: 0.1, scale: 0.5, filter: 'grayscale(1)' },
                    { opacity: 1, scale: 1, filter: 'grayscale(0)', boxShadow: '0 0 30px rgba(0, 219, 198, 0.4)', duration: 0.5 },
                    (i * 0.1) + 0.5
                );
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 z-0 bg-black overflow-hidden pointer-events-none">
            {/* SVG Layer for lines */}
            <svg className="absolute inset-0 w-full h-full z-0">
                {nodes.map((_, i) => (
                    <line
                        key={i}
                        ref={el => lineRefs.current[i] = el}
                        x1="50%"
                        y1="50%"
                        x2={`${nodes[i].x}%`}
                        y2={`${nodes[i].y}%`}
                        stroke="url(#lineGradient)"
                        strokeWidth="2"
                        className="opacity-40"
                    />
                ))}
                <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00dbc6" />
                        <stop offset="100%" stopColor="#00ff41" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Central Node */}
            <div 
                ref={centerRef}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/5 backdrop-blur-3xl border border-turquoise-500/50 rounded-2xl z-20 flex items-center justify-center glow-turquoise animate-pulse"
            >
                <Share2 size={40} className="text-turquoise-500" />
            </div>

            {/* External Nodes */}
            {nodes.map((node, i) => {
                const Icon = node.icon;
                return (
                    <div
                        key={i}
                        ref={el => nodeRefs.current[i] = el}
                        className="absolute w-16 h-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl z-20 flex flex-col items-center justify-center transition-all duration-500"
                        style={{ 
                            left: `${node.x}%`, 
                            top: `${node.y}%`,
                            transform: 'translate(-50%, -50%)' 
                        }}
                    >
                        <Icon size={24} className="text-white/80 mb-1" />
                        <span className="text-[8px] font-bold uppercase tracking-tighter text-white/40">{node.label}</span>
                    </div>
                );
            })}
        </div>
    );
};
