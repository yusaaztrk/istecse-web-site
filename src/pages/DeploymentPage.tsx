import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Launchpad } from '../components/Launchpad';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Profesyonel Mağaza Yönetimi",
    description: "Apple Developer ve Google Play Console süreçlerinin tüm teknik gereksinimlerini biz yönetiyoruz. Karmaşık sertifikalar ve konfigürasyonlar artık bizim sorumluluğumuzda.",
    color: "from-[#110505] to-[#2e140a]",
    icon: "🏗️"
  },
  {
    title: "App Store Optimization (ASO)",
    description: "Uygulamanızın sadece mağazada olması yetmez; görünür olması gerekir. Stratejik başlık, açıklama ve anahtar kelime çalışmasıyla organik indirmelerinizi artırıyoruz.",
    color: "from-[#05111a] to-[#0a2e4d]",
    icon: "📈"
  },
  {
    title: "Hızlı Onay Garantisi",
    description: "Apple ve Google'ın katı inceleme standartlarına %100 uyumlu hazırlık süreciyle, ret almadan ve zaman kaybetmeden en kısa sürede yayına giriyoruz.",
    color: "from-[#051a08] to-[#0a4d13]",
    icon: "✅"
  },
  {
    title: "Küresel Dağıtım Pulsarı",
    description: "Uygulamanızı tek seferde 170'den fazla ülkede yayına alıyor, global pazarda yerinizi sağlamlaştırmak için bölgesel stratejiler uyguluyoruz.",
    color: "from-[#11051a] to-[#2e0a4d]",
    icon: "🌍"
  }
];

export const DeploymentPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const introContentRef = useRef<HTMLDivElement>(null);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        window.scrollTo(0, 0);

        // 1. Intro Animation
        const introTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=200%',
                scrub: 1,
                pin: true,
            }
        });

        // Intro titles reveal
        introTl.fromTo(introContentRef.current,
            { opacity: 0, scale: 0.8, filter: 'blur(20px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'power4.out' },
            0.5
        );

        // Fade everything out for launch
        introTl.to([introContentRef.current, ".launchpad-wrapper"], {
            opacity: 0,
            scale: 0.8,
            y: -150,
            filter: 'blur(30px)',
            duration: 1,
            ease: 'power2.in'
        }, 1.8);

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
                <Launchpad />
                
                <div 
                  ref={introContentRef} 
                  className="absolute inset-0 flex flex-col justify-center items-center z-10 px-6 text-center -mt-40 pointer-events-none"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-orange-500 uppercase italic leading-none drop-shadow-[0_0_20px_rgba(255,165,0,0.4)]">
                          GÖREVE <br /> <span className="text-white">HAZIR MISIN?</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-white/80">
                          <p>
                            Uygulamanızı <span className="text-orange-500 font-bold italic underline decoration-white/30 underline-offset-8">milyonlara</span> ulaştırmak için geri sayımı başlattık.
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
                className="relative h-screen flex items-center justify-center overflow-hidden z-[40] bg-[#050505]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} border-t border-white/5 shadow-[inset_0_20px_50px_rgba(0,0,0,0.5)]`} />
                
                <div className="relative z-10 max-w-4xl px-6 text-center panel-content overflow-hidden">
                  <div className="mb-10 inline-block p-6 rounded-[30px] bg-white/5 backdrop-blur-3xl border border-white/10 glow-orange">
                    <span className="text-7xl block animate-pulse">{panel.icon}</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white drop-shadow-2xl">
                    <span className="text-orange-500">{`>>`} </span> {panel.title}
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
              <div className="w-24 h-24 rounded-full border-2 border-orange-500/20 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-b-2 border-orange-500" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-orange-500/30 uppercase ml-[1.5em]">Misyon Başarıyla Tamamlandı</h2>
            </div>
        </div>
    );
};
