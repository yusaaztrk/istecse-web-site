import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import SplitType from 'split-type';
import { ShapeOverlay } from './ShapeOverlay';
import { cn } from '../lib/utils';

export const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [overlayFinished, setOverlayFinished] = useState(false);

  const animateText = () => {
    if (headlineRef.current && subtextRef.current) {
      const headlineSplit = new SplitType(headlineRef.current, { types: 'chars,words,lines' });
      const subtextSplit = new SplitType(subtextRef.current, { types: 'chars,words,lines' });

      const tl = gsap.timeline();

      tl.from(headlineSplit.chars, {
        x: 150,
        opacity: 0,
        duration: 0.7,
        ease: "power4.out",
        stagger: 0.04
      })
      .from(subtextSplit.chars, {
        x: 150,
        opacity: 0,
        duration: 0.7,
        ease: "power4.out",
        stagger: 0.02
      }, "-=0.4");
    }
  };

  useEffect(() => {
    if (overlayFinished) {
      animateText();
    }
  }, [overlayFinished]);

  useEffect(() => {
    // Particle Background
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: any[] = [];
    const particleCount = 100;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = `rgba(0, 219, 198, ${Math.random() * 0.5 + 0.1})`;
      }

      update(mouseX: number, mouseY: number) {
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 200) {
          this.x -= dx / 50;
          this.y -= dy / 50;
        }

        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas!.width) this.x = 0;
        else if (this.x < 0) this.x = canvas!.width;
        if (this.y > canvas!.height) this.y = 0;
        else if (this.y < 0) this.y = canvas!.height;
      }

      draw() {
        ctx!.fillStyle = this.color;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update(mouseX, mouseY);
        p.draw();
      });
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section id="hero" ref={heroRef} className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <ShapeOverlay onComplete={() => setOverlayFinished(true)} />
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40 pointer-events-none" />
      
      <div className="absolute inset-0 bg-radial-gradient from-turquoise-500/10 to-transparent pointer-events-none" />
      
      <div className="relative z-10 max-w-6xl w-full flex flex-col items-center gap-8">
        <div 
          ref={headlineRef} 
          className={cn(
            "text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-tight text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]",
            !overlayFinished && "opacity-0"
          )}
        >
          İsteğinizi söyleyin, istecse gerçekleştirsin!
        </div>

        <p 
          ref={subtextRef}
          className={cn(
            "text-lg md:text-xl text-white/80 max-w-3xl mx-auto font-light leading-relaxed",
            !overlayFinished && "opacity-0"
          )}
        >
          İstecse, hayallerinizi ve isteklerinizi gerçeğe dönüştüren teknoloji ortağınız. İhtiyacınız olan yazılım çözümlerini size özel tasarlıyor, işlerinizdeki verimliliği artırıyor ve dijital dünyada fark yaratmanızı sağlıyoruz.
        </p>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-turquoise-500 rounded-full" />
        </div>
      </div>
    </section>
  );
};
