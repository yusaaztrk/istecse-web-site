import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
    });

    tl.fromTo(textRef.current, { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: 'power4.out' })
      .fromTo(imageRef.current, { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: 'power4.out' }, '-=1');
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div ref={textRef}>
          <h2 className="text-sm uppercase tracking-[0.3em] text-turquoise-500 font-bold mb-4">About Us</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">We are a collective of digital craftsmen.</h3>
          <p className="text-lg text-white/60 mb-6 leading-relaxed font-light">
            Founded on the principles of innovation and excellence, ISTECSE pushes the boundaries of what's possible in the digital realm. We don't just build software; we create experiences that resonate.
          </p>
          <p className="text-lg text-white/60 mb-10 leading-relaxed font-light">
            Our team combines technical prowess with creative vision to deliver products that are not only functional but also visually stunning and emotionally engaging.
          </p>
          <div className="flex gap-12">
            <div>
              <div className="text-4xl font-bold text-turquoise-500 mb-1">150+</div>
              <div className="text-xs uppercase tracking-widest text-white/40">Projects Done</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-turquoise-500 mb-1">12</div>
              <div className="text-xs uppercase tracking-widest text-white/40">Awards Won</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-turquoise-500 mb-1">99%</div>
              <div className="text-xs uppercase tracking-widest text-white/40">Happy Clients</div>
            </div>
          </div>
        </div>
        
        <div ref={imageRef} className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden glass p-2">
            <img 
              src="https://picsum.photos/seed/studio/800/800" 
              alt="Studio" 
              className="w-full h-full object-cover rounded-2xl opacity-80 grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-turquoise-500/20 blur-3xl rounded-full -z-10" />
          <div className="absolute -top-6 -left-6 w-48 h-48 bg-turquoise-500/20 blur-3xl rounded-full -z-10" />
        </div>
      </div>
    </section>
  );
};
