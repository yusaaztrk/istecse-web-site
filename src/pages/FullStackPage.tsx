import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BlueprintDrawing } from '../components/BlueprintDrawing';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Uçtan Uca Mimari",
    description: "Frontend'in estetiğini Backend'in gücüyle birleştiriyoruz. Tek bir vizyonla tasarlanmış, uyum içindeki tam kapsamlı sistemler.",
    color: "from-[#051111] to-[#0a2e2b]",
    icon: "🏗️"
  },
  {
    title: "Modern Sentez",
    description: "React 19 ve Node.js/TypeScript gibi modern yığınların en iyi özelliklerini kullanarak performanslı ve ölçeklenebilir çözümler üretiyoruz.",
    color: "from-[#051105] to-[#0a2e0a]",
    icon: "🧪"
  },
  {
    title: "Kesintisiz Entegrasyon",
    description: "Kullanıcı arayüzü ile veri katmanı arasındaki akışı mükemmelleştiriyoruz. Sıfır gecikme, maksimum hız ve tam veri güvenliği.",
    color: "from-[#061514] to-[#0d3b38]",
    icon: "🔗"
  },
  {
    title: "Omnichannel Deneyim",
    description: "Web, Mobil ve Masaüstü platformlarda tutarlı, güçlü ve sürdürülebilir bir teknoloji altyapısı inşa ediyoruz.",
    color: "from-[#071a19] to-[#0e4642]",
    icon: "🌐"
  }
];

export const FullStackPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const introContentRef = useRef<HTMLDivElement>(null);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        window.scrollTo(0, 0);

        // 1. Intro Animation (Blueprint Reveal)
        const introTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=150%',
                scrub: 1.5,
                pin: true,
            }
        });

        // Text reveal in center
        introTl.fromTo(introContentRef.current,
            { opacity: 0, scale: 0.5, filter: 'blur(20px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'back.out(1.7)' },
            0.8
        );

        // 2. Layered Pinning for Panels
        panelsRef.current.forEach((panel, i) => {
          if (!panel) return;
          
          ScrollTrigger.create({
            trigger: panel,
            start: "top top",
            pin: true,
            pinSpacing: false,
          });

          // Text animation for each panel as it enters
          gsap.fromTo(panel.querySelector('.panel-content'),
            { y: 150, opacity: 0, scale: 1 },
            { 
              y: 0, 
              opacity: 1, 
              scale: 1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: panel,
                start: "top 80%",
                end: "top 0%",
                scrub: 1.2
              }
            }
          );
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div className="bg-[#050505] text-white overflow-x-hidden font-sans">
            
            {/* INTRO SECTION */}
            <section ref={containerRef} className="relative h-screen overflow-hidden bg-black flex items-center justify-center">
                <BlueprintDrawing />
                
                <div 
                  ref={introContentRef} 
                  className="relative z-10 px-6 text-center"
                >
                    <div className="max-w-5xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase italic leading-none">
                          <span className="text-turquoise-500">FULL </span> 
                          <span className="text-[#00ff41]">STACK</span> <br /> 
                          <span className="text-white/20">ÇÖZÜMLER</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-white/80">
                          <p>
                            İki dünyayı <span className="text-turquoise-400 font-bold italic underline decoration-[#00ff41] underline-offset-8">kusursuz</span> bir sentezle birleştiriyoruz.
                          </p>
                      </div>
                    </div>
                </div>
            </section>

            {/* PANELS SECTION */}
            {panelsData.map((panel, i) => {
              const themeColor = i % 2 === 0 ? "turquoise" : "green";
              const accentColor = themeColor === "turquoise" ? "text-turquoise-500" : "text-[#00ff41]";
              const glowClass = themeColor === "turquoise" ? "glow-turquoise" : "glow-green";

              return (
                <section 
                  key={i}
                  ref={el => panelsRef.current[i] = el}
                  className="relative h-screen flex items-center justify-center overflow-hidden z-[30] bg-[#050505]"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} border-t border-white/5 shadow-[inset_0_20px_50px_rgba(0,0,0,0.5)]`} />
                  
                  <div className="relative z-10 max-w-4xl px-6 text-center panel-content overflow-hidden">
                    <div className={`mb-10 inline-block p-6 rounded-[30px] bg-white/5 backdrop-blur-3xl border border-white/10 ${glowClass}`}>
                      <span className="text-7xl block animate-pulse">{panel.icon}</span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white drop-shadow-2xl">
                      <span className={accentColor}># </span> {panel.title}
                    </h2>
                    <p className="text-xl md:text-2xl font-light text-white/70 leading-relaxed max-w-2xl mx-auto italic">
                      "{panel.description}"
                    </p>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent opacity-60" />
                </section>
              );
            })}

            <div className="h-screen flex flex-col items-center justify-center bg-black relative z-[40]">
              <div className="w-24 h-24 rounded-full border-2 border-white/10 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-t-2 border-turquoise-500 border-b-2 border-[#00ff41]" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-white/20 uppercase ml-[1.5em]">Büyük Resmi Görün</h2>
            </div>
        </div>
    );
};
