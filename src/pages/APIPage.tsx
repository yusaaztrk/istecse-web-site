import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NeuralMap } from '../components/NeuralMap';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Kesintisiz Veri Akışı",
    description: "Sistemler arası 7/24 kesintisiz, güvenli ve yüksek performanslı veri iletimi sağlıyoruz.",
    color: "from-[#051111] to-[#0a2e2b]",
    icon: "📡"
  },
  {
    title: "Global Entegrasyon",
    description: "Google, AWS, Stripe ve Azure gibi dünya devi platformlarla tam uyumlu ve optimize edilmiş yapılar.",
    color: "from-[#061514] to-[#0d3b38]",
    icon: "🌍"
  },
  {
    title: "Özel API Mimarisi",
    description: "İş süreçlerinize özel, dokümante edilmiş ve kolayca ölçeklendirilebilir API çözümleri geliştiriyoruz.",
    color: "from-[#051105] to-[#0a2e0a]",
    icon: "🛠️"
  },
  {
    title: "Gerçek Zamanlı İletişim",
    description: "WebSockets ve Webhooks kullanarak anlık veri senkronizasyonu ve bildirim sistemleri kuruyoruz.",
    color: "from-[#081f1e] to-[#10524d]",
    icon: "⚡"
  }
];

export const APIPage = () => {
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

        // Text reveal in center
        introTl.fromTo(introContentRef.current,
            { opacity: 0, scale: 0.5, filter: 'blur(20px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'back.out(1.7)' },
            0.5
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

          // Text animation for each panel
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
            
            {/* INTRO SECTION */}
            <section ref={containerRef} className="relative h-screen overflow-hidden bg-black flex items-center justify-center">
                <NeuralMap />
                
                <div 
                  ref={introContentRef} 
                  className="relative z-10 px-6 text-center"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-turquoise-500 uppercase italic leading-none drop-shadow-[0_0_20px_rgba(0,219,198,0.4)]">
                          API <br /> <span className="text-[#00ff41]">ENTEGRASYONU</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-white/80">
                          <p>
                            Dünyanın verisini <span className="text-turquoise-400 font-bold italic underline decoration-[#00ff41] underline-offset-8">kesintisiz</span> bir ağ ile birbirine bağlıyoruz.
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
                <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} border-t border-white/5 shadow-[inset_0_20px_50px_rgba(0,0,0,0.5)]`} />
                
                <div className="relative z-10 max-w-4xl px-6 text-center panel-content overflow-hidden">
                  <div className="mb-10 inline-block p-6 rounded-[30px] bg-white/5 backdrop-blur-3xl border border-white/10 glow-turquoise">
                    <span className="text-7xl block animate-pulse">{panel.icon}</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white drop-shadow-2xl">
                    <span className="text-turquoise-500">{">> "} </span> {panel.title}
                  </h2>
                  <p className="text-xl md:text-2xl font-light text-white/70 leading-relaxed max-w-2xl mx-auto italic">
                    "{panel.description}"
                  </p>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent opacity-60" />
              </section>
            ))}

            <div className="h-screen flex flex-col items-center justify-center bg-black relative z-[40]">
              <div className="w-24 h-24 rounded-full border-2 border-turquoise-500/20 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-b-2 border-[#00ff41]" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-[#00ff41]/30 uppercase ml-[1.5em]">Bağlantı Başarılı</h2>
            </div>
        </div>
    );
};
