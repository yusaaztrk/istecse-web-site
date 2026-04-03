import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PrecisionTarget } from '../components/PrecisionTarget';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Stratejik Hedefleme",
    description: "Reklam bütçenizi boşa harcamadan, doğru kitleye doğru zamanda ulaşmak için veri odaklı analizler ve derin demografik segmentasyon yapıyoruz.",
    color: "from-[#0c0c0c] to-[#1a1a14]", // Dark Gold-ish
    textColor: "text-yellow-400",
    icon: "🎯"
  },
  {
    title: "Platform Çeşitliliği",
    description: "Meta (Instagram/Facebook), Google Search, YouTube ve TikTok kanallarında birbiriyle konuşan entegre kampanya kurguları oluşturuyoruz.",
    color: "from-[#1a1a14] to-[#2e2e0a]", // Bronze-ish
    textColor: "text-[#facc15]",
    icon: "📡"
  },
  {
    title: "Bütçe ve ROI Analizi",
    description: "Reklam harcamalarınızın verimliliğini (ROAS) her saniye takip ediyor, her kuruşun maksimum 'Dönüşüm' getirmesi için çalışıyoruz.",
    color: "from-[#0a1a0f] to-[#142e1a]", // Growth Green-ish
    textColor: "text-emerald-400",
    icon: "📊"
  },
  {
    title: "Anlık Optimizasyon",
    description: "Kampanyaları sadece kurup bırakmıyor, anlık veriler ışığında kreatifleri, kitleleri ve bütçeyi sürekli optimize ederek zirveyi hedefliyoruz.",
    color: "from-[#110505] to-[#2e0a0a]", // Energy Red-ish
    textColor: "text-red-400",
    icon: "⚡"
  }
];

export const AdsManagementPage = () => {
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

        // 1. SEQUENCE: Target Animation (Already handled, let's coordinate)
        gsap.set(introContentRef.current, { opacity: 0, y: 100, filter: 'blur(20px)' });

        // Wait for target reveal (roughly first half)
        introTl.to({}, { duration: 2 }); 

        // 2. SEQUENCE: Target Fades, Title enters
        introTl.to('.precision-target-wrapper', {
            opacity: 0,
            scale: 1.5,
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
        <div className="bg-[#0c0c0c] text-white overflow-x-hidden font-sans">
            
            {/* INTRO SECTION */}
            <section ref={containerRef} className="relative h-screen overflow-hidden bg-black flex items-center justify-center">
                <div className="absolute inset-x-0 inset-y-0 z-10">
                    <PrecisionTarget />
                </div>
                
                <div 
                  ref={introContentRef} 
                  className="relative z-20 px-6 text-center pointer-events-none"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase italic leading-none drop-shadow-[0_0_50px_rgba(250,204,21,0.4)]">
                          REKLAM <br /> <span className="text-yellow-400">YÖNETİMİ</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-yellow-400/50">
                          <p>
                            Bütçenizi <span className="text-white font-bold italic underline decoration-yellow-500/50 underline-offset-8">matematiksel</span> bir büyüme motoruna dönüştürüyoruz.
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
                className="relative h-screen flex items-center justify-center overflow-hidden z-[40] bg-[#0c0c0c] border-t border-white/5"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} opacity-40`} />
                
                <div className="relative z-10 max-w-4xl px-6 text-center panel-content overflow-hidden font-sans">
                  <div className="mb-10 inline-block p-8 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-3xl shadow-[0_0_50px_rgba(250,204,21,0.1)]">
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
              <div className="w-24 h-24 rounded-full border-2 border-yellow-400/20 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-b-2 border-yellow-400" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-yellow-400/30 uppercase ml-[1.5em]">Sonuç Odaklılık</h2>
            </div>
        </div>
    );
};
