import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BusinessCard3D } from '../components/BusinessCard3D';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Unutulmaz İlk Etki",
    description: "İş dünyasında ilk saniyeler kritiktir. Tanıştığınız anda kalitesiyle sizi temsil eden, güven veren ve markanızı akılda kalıcı kılan tasarımlar yapıyoruz.",
    color: "from-[#0a0a0a] to-[#1a1a1a]", // Deep Black
    textColor: "text-[#d4af37]", // Gold
    icon: "🤝"
  },
  {
    title: "Dokusal Zenginlik",
    description: "Sadece görerek değil, hissederek fark edilen kabartma, lak (Spot UV) ve özel kesim çözümleriyle her karta fiziksel bir derinlik katıyoruz.",
    color: "from-[#110511] to-[#2e0a2e]", // Dark Purple/Plum
    textColor: "text-[#d946ef]", // Fuchsia
    icon: "✨"
  },
  {
    title: "Tipografik Disiplin",
    description: "Okunabilirliği en üst düzeyde tutarken, markanızın karakterini yansıtan seçkin yazı tipleri ve yerleşim disiplini ile profesyonelliği sunuyoruz.",
    color: "from-[#05111a] to-[#0a2e4d]", // Dark Navy
    textColor: "text-[#0ea5e9]", // Sky Blue
    icon: "🖋️"
  },
  {
    title: "Premium Baskı Hazırlığı",
    description: "Kalın gramajlı kağıtlardan özel dokulu yüzeylere kadar, en üst segment baskı teknikleri için %100 uyumlu, kusursuz teknik dosyalar teslim ediyoruz.",
    color: "from-[#1a1614] to-[#362620]", // Dark Bronze
    textColor: "text-[#b87333]", // Copper
    icon: "📜"
  }
];

export const BusinessCardPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const introContentRef = useRef<HTMLDivElement>(null);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        window.scrollTo(0, 0);

        // Global Timeline for the Intro pinning
        const introTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=250%', // More scrolling space for sequence
                scrub: 1,
                pin: true,
            }
        });

        // --- SEQUENCE 1: 3D Card Animation ---
        // Initially hide the title
        gsap.set(introContentRef.current, { opacity: 0, scale: 0.8, filter: 'blur(20px)' });

        // Rotate the 3D card (0 to 0.4)
        introTl.fromTo('#main-3d-card', 
            { rotateY: 0, rotateX: 10, scale: 0.9, opacity: 1 },
            { rotateY: 360, rotateX: -10, scale: 1.1, duration: 2, ease: 'power2.inOut' }
        );

        // Labels fade in and move slightly
        introTl.fromTo(['#label-doku', '#label-etki'],
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, stagger: 0.2, duration: 1 },
            0.5
        );

        // --- SEQUENCE 2: Card Disappear / Title Appear ---
        // 0.4 to 0.6: Exit Card
        introTl.to(['#main-3d-card', '#label-doku', '#label-etki'], {
            opacity: 0,
            scale: 1.5,
            filter: 'blur(20px)',
            duration: 1,
            ease: 'power2.in'
        }, 1.8);

        // 0.6 to 0.8: Enter Title
        introTl.fromTo(introContentRef.current,
            { opacity: 0, scale: 0.8, y: 100, filter: 'blur(20px)' },
            { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power4.out' },
            2.2
        );

        // --- SEQUENCE 3: Clear Intro for Panels ---
        introTl.to(introContentRef.current, {
            opacity: 0,
            y: -100,
            filter: 'blur(20px)',
            duration: 1,
            ease: 'power2.in'
        }, 3.5);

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
            { y: 150, opacity: 0, scale: 0.9 },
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
            
            {/* INTRO SECTION (Now sequence Card -> Title) */}
            <section ref={containerRef} className="relative h-screen overflow-hidden bg-black flex items-center justify-center">
                
                {/* 3D Animation Layer */}
                <div className="absolute inset-x-0 inset-y-0 z-10 flex items-center justify-center">
                    <BusinessCard3D />
                </div>
                
                {/* Title Layer (Initially Hidden) */}
                <div 
                  ref={introContentRef} 
                  className="relative z-20 px-6 text-center pointer-events-none"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase italic leading-none drop-shadow-[0_0_50px_rgba(212,175,55,0.4)]">
                          KURUMSAL <br /> <span className="text-[#d4af37]">PRESTİJ</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-white/50">
                          <p>
                            Tanışmanın en <span className="text-[#d4af37] font-bold italic underline decoration-white/30 underline-offset-8">prestijli</span> halini tasarlıyoruz.
                          </p>
                      </div>
                    </div>
                </div>
            </section>

            {/* PANELS SECTION */}
            {panelsData.map((panel, i) => (
              <section 
                key={i}
                ref={el => panelsRef.current[i] = el}
                className="relative h-screen flex items-center justify-center overflow-hidden z-[40] bg-[#050505] border-t border-white/5"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} opacity-40`} />
                
                <div className="relative z-10 max-w-4xl px-6 text-center panel-content overflow-hidden">
                  <div className="mb-10 inline-block p-8 rounded-[30px] bg-white/5 border border-white/10 backdrop-blur-3xl shadow-[0_0_50px_rgba(212,175,55,0.1)]">
                    <span className="text-7xl block animate-pulse">{panel.icon}</span>
                  </div>
                  <h2 className={`text-5xl md:text-7xl font-bold mb-8 tracking-tighter ${panel.textColor} drop-shadow-2xl`}>
                    <span className="opacity-10">&gt; </span> {panel.title}
                  </h2>
                  <p className="text-xl md:text-2xl font-light text-white/70 leading-relaxed max-w-2xl mx-auto italic">
                    "{panel.description}"
                  </p>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent opacity-60" />
              </section>
            ))}

            <div className="h-screen flex flex-col items-center justify-center bg-black relative z-[50]">
              <div className="w-24 h-24 rounded-full border-2 border-[#d4af37]/20 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-b-2 border-[#d4af37]" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-[#d4af37]/30 uppercase ml-[1.5em]">Kusursuz İlk İntiba</h2>
            </div>
        </div>
    );
};
