import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MeshBackground } from '../components/MeshBackground';
import { Music, ToggleLeft, Disc, Search } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    title: "Görsel Kimlik ve Estetik",
    description: "Markanızın ruhunu yansıtan, modern renk teorisi ve karakteristik tipografiyle sadece güzel değil, unutulmaz bir deneyim tasarlıyoruz.",
    color: "from-[#110511] to-[#2e0a2e]",
    icon: "🎨"
  },
  {
    title: "UX Mimarisi ve Akış",
    description: "Kullanıcının uygulama içindeki yolculuğunu sezgisel navigasyon ve 'parmak dostu' yerleşimlerle en az sürtünme ile tamamlanmasını sağlıyoruz.",
    color: "from-[#05111a] to-[#0a2e4d]",
    icon: "🧭"
  },
  {
    title: "Akıllı Mikro-Etkileşimler",
    description: "Butonlardaki haptik geri bildirimler, akıcı sayfa geçişleri ve küçük animasyon detaylarıyla uygulamaya hayat veriyoruz.",
    color: "from-[#111105] to-[#2e2e0a]",
    icon: "💫"
  },
  {
    title: "Erişilebilirlik (A11y)",
    description: "Kapsayıcı tasarım prensipleriyle, uygulamanın herkes için (görme, duyma engelliler dahil) eşit ve konforlu bir kullanım sunmasını sağlıyoruz.",
    color: "from-[#051a08] to-[#0a4d13]",
    icon: "♿"
  }
];

export const UIDesignPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const introContentRef = useRef<HTMLDivElement>(null);
    const floatersRef = useRef<(HTMLDivElement | null)[]>([]);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        window.scrollTo(0, 0);

        // 1. Floating Glass components in Intro
        floatersRef.current.forEach((floater, i) => {
            if (!floater) return;
            
            gsap.to(floater, {
              y: 'random(-50, 50)',
              rotation: 'random(-10, 10)',
              duration: 'random(3, 6)',
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: i * 0.5
            });

            // Parallax as we scroll
            gsap.to(floater, {
                y: -300,
                x: i % 2 === 0 ? -100 : 100,
                opacity: 0,
                rotate: i % 2 === 0 ? -45 : 45,
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: 'top top',
                  end: '+=100%',
                  scrub: 1
                }
            });
        });

        // 2. Intro Text Animation
        const introTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=150%',
                scrub: 1,
                pin: true,
            }
        });

        introTl.fromTo(introContentRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, ease: 'power4.out' },
            0.5
        );

        introTl.to(introContentRef.current, {
            opacity: 0,
            scale: 0.8,
            filter: 'blur(30px)',
            duration: 1
        }, 1.5);

        // 3. Layered Pinning for Panels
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
            
            {/* INTRO SECTION */}
            <section ref={containerRef} className="relative h-screen overflow-hidden bg-black flex items-center justify-center">
                <MeshBackground />
                
                {/* Floating Glass Components */}
                <div ref={el => floatersRef.current[0] = el} className="absolute top-[15%] left-[10%] w-48 h-48 rounded-[30px] bg-white/5 backdrop-blur-3xl border border-white/10 flex items-center justify-center rotate-[-10deg] shadow-2xl z-10">
                    <Music size={48} className="text-pink-500 opacity-60" />
                </div>
                <div ref={el => floatersRef.current[1] = el} className="absolute bottom-[20%] left-[20%] w-64 h-32 rounded-[25px] bg-white/5 backdrop-blur-3xl border border-white/10 p-6 flex flex-col justify-center rotate-[5deg] shadow-2xl z-10">
                    <div className="w-full h-2 bg-white/10 rounded-full mb-4" />
                    <div className="w-2/3 h-2 bg-white/10 rounded-full" />
                </div>
                <div ref={el => floatersRef.current[2] = el} className="absolute top-[25%] right-[15%] w-40 h-16 rounded-full bg-white/5 backdrop-blur-3xl border border-white/10 flex items-center justify-around px-4 rotate-[15deg] shadow-2xl z-10">
                     <ToggleLeft size={24} className="text-cyan-400 opacity-60" />
                     <div className="w-12 h-2 bg-white/20 rounded-full" />
                </div>
                <div ref={el => floatersRef.current[3] = el} className="absolute bottom-[10%] right-[10%] w-56 h-56 rounded-full bg-white/5 backdrop-blur-3xl border border-white/10 flex items-center justify-center rotate-[-5deg] shadow-2xl z-10 overflow-hidden">
                    <Disc size={80} className="text-purple-500 opacity-30 animate-spin-slow" />
                </div>
                
                <div 
                  ref={introContentRef} 
                  className="relative z-20 px-6 text-center -mt-20 pointer-events-none"
                >
                    <div className="max-w-4xl mx-auto space-y-12">
                       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase italic leading-none drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                          UI/UX <br /> <span className="text-pink-500">MOBILE DESIGN</span>
                       </h1>
                      
                      <div className="space-y-8 text-xl md:text-3xl font-light text-white/80">
                          <p>
                            Piksellerin <span className="text-pink-500 font-bold italic underline decoration-white/30 underline-offset-8">tutkuyla</span> buluştuğu noktada bir deneyim inşa ediyoruz.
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
                  <div className="mb-10 inline-block p-6 rounded-[30px] bg-white/5 backdrop-blur-3xl border border-white/10 glow-pink">
                    <span className="text-7xl block animate-pulse">{panel.icon}</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white drop-shadow-2xl">
                    <span className="text-pink-500">* </span> {panel.title}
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
              <div className="w-24 h-24 rounded-full border-2 border-pink-500/20 flex items-center justify-center animate-spin-slow mb-8">
                <div className="w-16 h-16 rounded-full border-b-2 border-pink-500" />
              </div>
              <h2 className="text-2xl font-light tracking-[1.5em] text-pink-500/30 uppercase ml-[1.5em]">Tasarım Sezgidir</h2>
            </div>
        </div>
    );
};
