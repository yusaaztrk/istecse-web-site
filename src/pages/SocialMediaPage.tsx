import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SocialMediaPhone } from '../components/SocialMediaPhone';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "İçerik Stratejisi",
    description: "Markanızın ruhunu yansıtan, hedef kitlenizle bağ kuran özgün ve trend odaklı görsel/metin stratejileri ile dijitalde fark yaratıyoruz.",
    color: "from-[#facc15] to-[#ca8a04]", // Yellow (Social Main)
    textColor: "text-yellow-400",
    icon: "🎨"
  },
  {
    title: "Instagram Estetiği",
    description: "Kusursuz feed düzeni, etkileşim artıran storyler ve viral potansiyelli reels videoları ile markanızı görsel bir şölene dönüştürüyoruz.",
    color: "from-[#833ab4] to-[#fd1d1d]", // Insta Gradient colors
    textColor: "text-pink-500",
    icon: "📸"
  },
  {
    title: "TikTok & Video Dinamiği",
    description: "Platformun enerjisine uygun, kısa, vurucu ve keşfete düşme odaklı video içerik üretim süreçleri ile trendlere yön veriyoruz.",
    color: "from-[#000000] to-[#25f4ee]", // TikTok colors
    textColor: "text-teal-400",
    icon: "🎥"
  },
  {
    title: "Veri ve Raporlama",
    description: "Paylaşımların performansını anlık takip ediyor, ay sonunda veriler ışığında büyüme grafiklerinizi şeffafça sizinle paylaşıyoruz.",
    color: "from-[#0a1a1a] to-[#0ea5e9]", // Data/Blue colors
    textColor: "text-blue-400",
    icon: "📊"
  }
];

export const SocialMediaPage = () => {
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

        // 1. SEQUENCE: Phone Animation (Controlled by scroll)
        gsap.set(introContentRef.current, { opacity: 0, y: 100, filter: 'blur(20px)' });

        // Wait for phone rotation (roughly first half)
        introTl.to({}, { duration: 2 }); 

        // 2. SEQUENCE: Phone Fades, Title enters
        introTl.to('.social-phone-wrapper', {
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
        <div className="bg-[#050505] text-white overflow-x-hidden font-sans">
            
            {/* INTRO SECTION */}
            <section ref={containerRef} className="relative h-screen overflow-hidden bg-black flex items-center justify-center">
                <div className="absolute inset-x-0 inset-y-0 z-10">
                    <SocialMediaPhone />
                </div>
                
                <div 
                  ref={introContentRef} 
                  className="relative z-20 px-6 text-center pointer-events-none"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase italic leading-none drop-shadow-[0_0_50px_rgba(250,204,21,0.5)]">
                          SOSYAL <br /> <span className="text-yellow-400">HAKİMİYET</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-yellow-400/50">
                          <p>
                            Markanızın dijital sesini <span className="text-white font-bold italic underline decoration-yellow-500/50 underline-offset-8">viral</span> başarılara dönüştürüyoruz.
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
              <h2 className="text-2xl font-light tracking-[1.5em] text-yellow-400/30 uppercase ml-[1.5em]">Etkileşim Sanattır</h2>
            </div>
        </div>
    );
};
