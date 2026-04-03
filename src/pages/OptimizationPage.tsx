import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Speedometer } from '../components/Speedometer';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Lighthouse Mükemmeliyeti",
    description: "100/100 skorlarla Google aramalarında en üst sıraya yükselin ve SEO gücünüzü maksimize edin.",
    color: "from-[#110505] to-[#2e0a0a]",
    icon: "🏮"
  },
  {
    title: "Akıllı Varlık Yönetimi",
    description: "WebP formatında görseller, Lazy Loading teknolojisi ve akıllı önbelleğe alma stratejileri ile her pikseli optimize ediyoruz.",
    color: "from-[#111105] to-[#2e2e0a]",
    icon: "📦"
  },
  {
    title: "Core Web Vitals",
    description: "LCP, FID ve CLS metriklerinde en düşük gecikme ve en yüksek stabilite ile kusursuz bir kullanıcı deneyimi sunuyoruz.",
    color: "from-[#051105] to-[#0a2e0a]",
    icon: "📈"
  },
  {
    title: "Gerçek Işık Hızı",
    description: "Saniyelerin değil, milisaniyelerin kritik olduğu dijital dünyada ışık hızında bir web performansı garanti ediyoruz.",
    color: "from-[#051111] to-[#0a2e2b]",
    icon: "🚀"
  }
];

export const OptimizationPage = () => {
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

        // Intro text fade out as speedometer accelerates
        introTl.to(introContentRef.current, {
            y: -150,
            opacity: 0,
            scale: 0.8,
            filter: 'blur(20px)',
            duration: 1
        }, 0.5);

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
                <Speedometer />
                
                <div 
                  ref={introContentRef} 
                  className="relative z-10 px-6 text-center -mt-40"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase italic leading-none drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                          PERFORMANS <br /> <span className="text-[#00ff41]">OPTİMİZASYONU</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-white/80">
                          <p>
                            Daha <span className="text-[#00ff41] font-bold italic underline decoration-white/30 underline-offset-8">hızlı</span> bir dünya için milisaniyeleri optimize ediyoruz.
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
                    <span className="text-[#00ff41]"># </span> {panel.title}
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
              <div className="w-24 h-24 rounded-full border-2 border-[#00ff41]/20 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-b-2 border-[#00ff41]" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-[#00ff41]/40 uppercase ml-[1.5em]">Hız Tutkudur</h2>
            </div>
        </div>
    );
};
