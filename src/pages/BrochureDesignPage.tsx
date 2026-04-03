import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brochure3D } from '../components/Brochure3D';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Görsel Hikaye Anlatıcılığı",
    description: "Markanızın mesajını sadece okunan değil, her sayfasında hissedilen bir hikayeye dönüştüren akıcı mizanpajlar tasarlıyoruz.",
    color: "from-[#0a1a0f] to-[#142e1a]", // Deep Dark Green
    textColor: "text-emerald-500",
    icon: "📖"
  },
  {
    title: "Kusursuz Tipografi",
    description: "Bilgiyi estetikle buluşturan, hiyerarşisi güçlü ve okunabilirliği en üst düzeyde yazı karakteri seçimleri ile profesyonel bir duruş sergiliyoruz.",
    color: "from-[#0a1a1a] to-[#142e2e]", // Deep Dark Teal
    textColor: "text-teal-400",
    icon: "🖋️"
  },
  {
    title: "Renk ve Denge Disiplini",
    description: "Sayfalar arasında görsel bir ritim yaratan, markanızın paletiyle uyumlu etkileyici renk oyunları ve boşluk kullanımı ile göz yormayan dengeler kuruyoruz.",
    color: "from-[#110511] to-[#2e0a2e]", // Dark Purple
    textColor: "text-fuchsia-400",
    icon: "⚖️"
  },
  {
    title: "Baskı ve Kaplama Uzmanlığı",
    description: "Mat kuşe, lak (Spot UV), kabartma veya gofre gibi dokusal detaylarla fark edilen en üst kalite baskı hazırlığı ve materyal danışmanlığı sunuyoruz.",
    color: "from-[#1a1614] to-[#362620]", // Dark Bronze
    textColor: "text-orange-500",
    icon: "🏗️"
  }
];

export const BrochureDesignPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const introContentRef = useRef<HTMLDivElement>(null);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        window.scrollTo(0, 0);

        // Intro Timeline with sequence
        const introTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=250%',
                scrub: 1,
                pin: true,
            }
        });

        // 1. SEQUENCE: Card Unfolds (Handled by component via scrub, but we can sequence here)
        // Hidden title
        gsap.set(introContentRef.current, { opacity: 0, y: 100, filter: 'blur(20px)' });

        // Wait for brochure to unfold (roughly first half of scroll)
        introTl.to({}, { duration: 2 }); // Placeholder for brochure unfold scroll

        // 2. SEQUENCE: Brochures Fades out, Title enters
        introTl.to('.brochure-3d-wrapper', {
            opacity: 0,
            scale: 1.2,
            filter: 'blur(30px)',
            duration: 1,
            ease: 'power2.in'
        }, 2);

        introTl.fromTo(introContentRef.current,
            { opacity: 0, scale: 0.8, y: 100, filter: 'blur(20px)' },
            { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: 'power4.out' },
            2.5
        );

        // 3. SEQUENCE: Title Fades Out for Panels
        introTl.to(introContentRef.current, {
            opacity: 0,
            y: -150,
            filter: 'blur(20px)',
            duration: 1,
            ease: 'power2.in'
        }, 4.5);

        // Layered Pinning for Panels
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
                scrub: 1.5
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
                <div className="absolute inset-x-0 inset-y-0 z-10">
                    <Brochure3D />
                </div>
                
                <div 
                  ref={introContentRef} 
                  className="relative z-20 px-6 text-center pointer-events-none"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase italic leading-none drop-shadow-[0_0_50px_rgba(45,212,191,0.3)]">
                          GÖRSEL <br /> <span className="text-teal-400">HİKAYE</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-white/50">
                          <p>
                            Fikirleri sayfalara <span className="text-teal-400 font-bold italic underline decoration-white/30 underline-offset-8">titizlikle</span> fısıldıyoruz.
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
                  <div className="mb-10 inline-block p-8 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-3xl shadow-[0_0_50px_rgba(45,212,191,0.1)]">
                    <span className="text-7xl block animate-pulse">{panel.icon}</span>
                  </div>
                  <h2 className={`text-5xl md:text-7xl font-bold mb-8 tracking-tighter ${panel.textColor} drop-shadow-2xl`}>
                    <span className="opacity-10"># </span> {panel.title}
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
              <div className="w-24 h-24 rounded-full border-2 border-teal-400/20 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-b-2 border-teal-400" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-teal-400/30 uppercase ml-[1.5em]">Tasarım Akıştır</h2>
            </div>
        </div>
    );
};
