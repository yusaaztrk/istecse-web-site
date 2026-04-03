import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SynergyCore } from '../components/SynergyCore';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Tek Kod Tabanı",
    description: "Flutter ve React Native kullanarak hem iOS hem de Android için tek bir kod tabanıyla geliştirme yapıyor, yayılım hızını iki katına çıkarıyoruz.",
    color: "from-[#051a1a] to-[#0a4d4d]",
    icon: "🧩"
  },
  {
    title: "Maliyet ve Zaman Tasarrufu",
    description: "İki ayrı ekip yerine tek bir uzman ekiple geliştirme sürecini %40'a varan oranda kısaltıyor ve bütçenizi optimize ediyoruz.",
    color: "from-[#05111a] to-[#0a2e4d]",
    icon: "⏳"
  },
  {
    title: "Yerel Performans Hissi",
    description: "Hızlı derlenen (AOT) ve native bileşenlerle doğrudan iletişim kuran altyapılar sayesinde, saf native uygulamalardan farksız bir hız sunuyoruz.",
    color: "from-[#11051a] to-[#2e0a4d]",
    icon: "⚡"
  },
  {
    title: "Anlık Güncelleme Kolaylığı",
    description: "CodePush gibi teknolojilerle, uygulama mağazası onay süreçlerini beklemeden kritik hataları ve güncellemeleri anında yayınlayabiliyoruz.",
    color: "from-[#051a11] to-[#0a4d2e]",
    icon: "🔄"
  }
];

export const CrossPlatformPage = () => {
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
                end: '+=150%',
                scrub: 1,
                pin: true,
            }
        });

        // Intro text reveal
        introTl.fromTo(introContentRef.current,
            { opacity: 0, scale: 0.8, filter: 'blur(20px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'power4.out' },
            0.5
        );

        // Clear intro
        introTl.to([introContentRef.current, ".synergy-core-wrapper"], {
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
                <SynergyCore />
                
                <div 
                  ref={introContentRef} 
                  className="absolute inset-0 flex flex-col justify-center items-center z-20 px-6 text-center -mt-20 pointer-events-none"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-[#00D2FF] uppercase italic leading-none drop-shadow-[0_0_20px_rgba(0,210,255,0.4)]">
                          CROSS-PLATFORM <br /> SOLUTIONS
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-white/80">
                          <p>
                            Tek kod tabanıyla <span className="text-[#00D2FF] font-bold italic underline decoration-white/30 underline-offset-8">sınırsız</span> platformda güçlenin.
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
                  <div className="mb-10 inline-block p-6 rounded-[30px] bg-white/5 backdrop-blur-3xl border border-white/10 glow-turquoise">
                    <span className="text-7xl block animate-pulse">{panel.icon}</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white drop-shadow-2xl">
                    <span className="text-[#00D2FF]"># </span> {panel.title}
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
              <div className="w-24 h-24 rounded-full border-2 border-[#00D2FF]/20 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-b-2 border-[#00D2FF]" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-[#00D2FF]/30 uppercase ml-[1.5em]">Güç Odaklı Sinerji</h2>
            </div>
        </div>
    );
};
