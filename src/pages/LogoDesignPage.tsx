import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LogoBlueprint } from '../components/LogoBlueprint';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Marka Kimliği",
    description: "Sizi rakiplerinizden ayıran, özgün ve karakteristik bir görsel dil oluşturuyoruz. Markanızın hikayesini tek bir sembolde buluşturuyoruz.",
    color: "from-[#1a1614] to-[#2e2620]", // Dark Bronze
    textColor: "text-[#d4af37]", // Gold
    icon: "💎"
  },
  {
    title: "Minimalist Yaklaşım",
    description: "'Az çoktur' felsefesiyle, karmaşıklıktan uzak ama akılda kalıcılığı en üst düzeyde olan mesajı güçlü tasarımlar üretiyoruz.",
    color: "from-[#161a1d] to-[#2c3338]", // Dark Silver
    textColor: "text-[#c0c0c0]", // Silver
    icon: "🎯"
  },
  {
    title: "Altın Oran ve Geometri",
    description: "Matematiksel kusursuzlukla, her açıdan dengeli ve profesyonel yapılar kurarak görsel bir denge garantisi veriyoruz.",
    color: "from-[#1c1410] to-[#362620]", // Dark Copper
    textColor: "text-[#b87333]", // Copper
    icon: "📏"
  },
  {
    title: "Çok Yönlü Kullanım",
    description: "Kartvizitten dijital mecraya, her boyutta ve medyada kalitesini koruyan, %100 vektörel ve ölçeklenebilir çözümler sunuyoruz.",
    color: "from-[#141a16] to-[#202e26]", // Dark Platinum/Greenish
    textColor: "text-[#e5e4e2]", // Platinum
    icon: "🔄"
  }
];

export const LogoDesignPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const introContentRef = useRef<HTMLDivElement>(null);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
    const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

    useEffect(() => {
        window.scrollTo(0, 0);

        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            setMousePos({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);

        // 1. Intro Animation
        const introTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=150%',
                scrub: 1,
                pin: true,
            }
        });

        // Intro text reveal
        introTl.fromTo(introContentRef.current,
            { opacity: 0, scale: 0.8, y: 50 },
            { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'power4.out' },
            0.5
        );

        // Fade out
        introTl.to([introContentRef.current, ".logo-blueprint-wrapper"], {
            opacity: 0,
            scale: 0.8,
            y: -150,
            filter: 'blur(30px)',
            duration: 1,
            ease: 'power2.in'
        }, 1.5);

        // 2. Layered Pinning for Panels
        panelsRef.current.forEach((panel, i) => {
          if (!panel) return;
          
          ScrollTrigger.create({
            trigger: panel,
            start: "top top",
            pin: true,
            pinSpacing: false,
          });

          // Text animation for each panel
          gsap.fromTo(panel.querySelector('.panel-content'),
            { y: 150, opacity: 0 },
            { 
              y: 0, 
              opacity: 1, 
              ease: "power4.out",
              scrollTrigger: {
                trigger: panel,
                start: "top 80%",
                end: "top 20%",
                scrub: 1.2
              }
            }
          );
        });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div className="bg-[#0f0e0d] text-white overflow-x-hidden font-sans">
            
            {/* Dynamic Vignette Hover Effect */}
            <div 
                className="fixed inset-0 z-50 pointer-events-none opacity-40 transition-opacity duration-1000"
                style={{
                    background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, transparent 20%, rgba(212, 175, 55, 0.05) 50%, #0f0e0d 90%)`
                }}
            />

            {/* INTRO SECTION */}
            <section ref={containerRef} className="relative h-screen overflow-hidden bg-[#0f0e0d] flex items-center justify-center">
                <LogoBlueprint />
                
                <div 
                  ref={introContentRef} 
                  className="absolute inset-0 flex flex-col justify-center items-center z-20 px-6 text-center pointer-events-none"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase italic leading-none">
                          LOGO <br /> <span className="bg-gradient-to-r from-[#d4af37] via-[#c0c0c0] to-[#b87333] bg-clip-text text-transparent">ELITE SUITE</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-white/50">
                          <p>
                            Kaliteye giden yol <span className="text-[#d4af37] font-bold italic underline decoration-[#d4af37]/30 underline-offset-8">matematiksel</span> kusursuzluktan geçer.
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
                className="relative h-screen flex items-center justify-center overflow-hidden z-[40] bg-[#0f0e0d] border-t border-white/5"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} opacity-40`} />
                
                <div className="relative z-10 max-w-4xl px-6 text-center panel-content overflow-hidden">
                  <div className="mb-10 inline-block p-8 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-3xl shadow-[0_0_50px_rgba(212,175,55,0.1)]">
                    <span className="text-7xl block animate-pulse">{panel.icon}</span>
                  </div>
                  <h2 className={`text-5xl md:text-7xl font-bold mb-8 tracking-tighter ${panel.textColor} drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]`}>
                    <span className="opacity-10">/ </span> {panel.title}
                  </h2>
                  <p className="text-xl md:text-2xl font-light text-white/60 leading-relaxed max-w-2xl mx-auto italic">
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
              <h2 className="text-2xl font-light tracking-[1.5em] text-[#d4af37]/30 uppercase ml-[1.5em]">Kimlik Aşktır</h2>
            </div>
        </div>
    );
};
