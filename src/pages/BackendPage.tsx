import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MatrixRain } from '../components/MatrixRain';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Ölçeklenebilir Sistemler",
    description: "Cloud-native mimari ve microservices ile milyonlarca kullanıcıya hazır, esnek ve dayanıklı arka uç sistemleri.",
    color: "from-[#051105] to-[#0a2e0a]",
    icon: "⚙️"
  },
  {
    title: "Güvenilir Veri Yönetimi",
    description: "PostgreSQL, MongoDB ve Redis gibi modern veritabanı çözümleriyle verileriniz her zaman güvende ve hızlı.",
    color: "from-[#061506] to-[#0c3a0c]",
    icon: "🗄️"
  },
  {
    title: "Maksimum Güvenlik",
    description: "JWT, OAuth2 ve gelişmiş şifreleme yöntemleriyle uçtan uca koruma sağlayan, siber saldırılara dayanıklı altyapı.",
    color: "from-[#071a07] to-[#0e460e]",
    icon: "🛡️"
  },
  {
    title: "API ve Entegrasyon",
    description: "RESTful, GraphQL ve WebSocket teknolojileriyle diğer servislerle kesintisiz ve yüksek performanslı iletişim.",
    color: "from-[#081f08] to-[#105210]",
    icon: "🔌"
  }
];

export const BackendPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const introContentRef = useRef<HTMLDivElement>(null);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        window.scrollTo(0, 0);

        // 1. Intro Animation (Matrix Reveal)
        const introTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=100%',
                scrub: 1.5,
                pin: true,
            }
        });

        // Backend text zoom and fade out as we scroll
        introTl.to(introContentRef.current, {
            scale: 2.5,
            opacity: 0,
            filter: 'blur(30px)',
            duration: 2,
            ease: 'power2.in'
        }, 0);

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
            { y: 150, opacity: 0, scale: 0.8 },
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
        <div className="bg-[#050505] text-[#00ff41] font-mono overflow-x-hidden">
            
            {/* INTRO SECTION */}
            <section ref={containerRef} className="relative h-screen overflow-hidden bg-black">
                <MatrixRain />
                
                <div 
                  ref={introContentRef} 
                  className="absolute inset-0 flex flex-col justify-center items-center z-10 px-6 text-center"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-[#00ff41] uppercase italic leading-none drop-shadow-[0_0_15px_rgba(0,255,65,0.5)]">
                          BACKEND <br /> MİMARİSİ
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-[#00ff41]/80">
                          <p>
                            Görünmeyeni <span className="text-[#00ff41] font-bold italic underline decoration-[#00ff41]/50 underline-offset-8">kusursuz</span> kılıyoruz.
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
                className="relative h-screen flex items-center justify-center overflow-hidden z-[30] bg-[#050505]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} border-t border-[#00ff41]/10 shadow-[inset_0_20px_50px_rgba(0,0,0,0.5)]`} />
                
                <div className="relative z-10 max-w-4xl px-6 text-center panel-content overflow-hidden">
                  <div className="mb-10 inline-block p-6 rounded-[30px] bg-black/40 backdrop-blur-3xl border border-[#00ff41]/20 glow-green">
                    <span className="text-7xl block animate-pulse">{panel.icon}</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white drop-shadow-2xl">
                    <span className="text-[#00ff41]">/ </span> {panel.title}
                  </h2>
                  <p className="text-xl md:text-2xl font-light text-[#00ff41]/70 leading-relaxed max-w-2xl mx-auto italic">
                    "{panel.description}"
                  </p>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent opacity-60" />
              </section>
            ))}

            <div className="h-screen flex flex-col items-center justify-center bg-black relative z-[40]">
              <div className="w-24 h-24 rounded-full border-2 border-[#00ff41]/20 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-b-2 border-[#00ff41]" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-[#00ff41]/40 uppercase ml-[1.5em]">Veriyi Yönetin</h2>
            </div>
        </div>
    );
};
