import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Layout, Cpu, Smartphone, Monitor, MousePointer2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const tags = [
  "<div>", "flex", "grid", "<section>", "animate-pulse", "hover:scale-110", 
  "bg-turquoise-500", "transition-all", "rounded-3xl", "backdrop-blur",
  "@media", "import { gsap }", "const [data]", "useEffect()", "<Navbar />",
  "w-full", "h-screen", "uppercase", "tracking-widest", "z-index: 50"
];

const panelsData = [
  {
    title: "Süper Hızlı Performans",
    description: "Core Web Vitals değerlerinde yeşil skorlar. Saniyeler içinde değil, milisaniyeler içinde yüklenen sayfalar.",
    color: "from-[#051111] to-[#0a2e2b]",
    icon: "⚡"
  },
  {
    title: "Ölçeklenebilir Mimari",
    description: "Büyüyen projeler için sağlam temel. Micro-frontends, Component-driven development ve temiz kod prensipleri.",
    color: "from-[#061514] to-[#0c3a36]",
    icon: "🏗️"
  },
  {
    title: "Modern Teknoloji Yığını",
    description: "React 19, GSAP, Tailwind CSS ve TypeScript ile geleceğin teknolojilerini bugünden kullanıyoruz.",
    color: "from-[#071a19] to-[#0e4642]",
    icon: "🚀"
  },
  {
    title: "UI/UX Mükemmeliyeti",
    description: "Kullanıcı dostu arayüzler, akıcı animasyonlar ve her cihazda kusursuz görünen responsive tasarımlar.",
    color: "from-[#081f1e] to-[#10524d]",
    icon: "🎨"
  }
];

export const FrontendPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const blueprintRef = useRef<HTMLDivElement>(null);
    const tagsContainerRef = useRef<HTMLDivElement>(null);
    const finalUIRef = useRef<HTMLDivElement>(null);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        window.scrollTo(0, 0);

        // --- THE ASSEMBLY ANIMATION ---
        const mainTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=150%',
                scrub: 1,
                pin: true,
            }
        });

        // 1. Initial State: Scattered Tags
        const tagElements = Array.from(tagsContainerRef.current?.children || []);
        tagElements.forEach((el) => {
            gsap.set(el, {
                x: (Math.random() - 0.5) * window.innerWidth * 1.5,
                y: (Math.random() - 0.5) * window.innerHeight * 1.5,
                z: (Math.random() - 0.5) * 500,
                opacity: 0.3,
                scale: 0.5 + Math.random(),
                rotation: Math.random() * 360
            });
        });

        // 2. Scroll Animation: Tags Assemble to Center
        mainTl.to(tagElements, {
            x: 0,
            y: 0,
            z: 0,
            rotation: 0,
            scale: 0.8,
            opacity: 0,
            stagger: {
                amount: 1,
                from: "random"
            },
            duration: 2,
            ease: "power2.inOut"
        }, 0);

        // 3. Blueprint Frame Glows
        mainTl.fromTo(blueprintRef.current, 
            { opacity: 0, scale: 0.8, border: '1px solid rgba(45,212,191,0.1)' },
            { opacity: 1, scale: 1, border: '2px solid rgba(45,212,191,1)', duration: 1 }, 
            0.5
        );

        // 4. Transform Blueprint to Real UI
        mainTl.to(blueprintRef.current, {
            borderColor: 'transparent',
            backgroundColor: 'rgba(45,212,191,0.05)',
            duration: 0.5
        }, 1.5);

        mainTl.fromTo(finalUIRef.current,
            { opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' },
            { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'back.out(1.7)' },
            1.5
        );

        // Panels Reveal (Standardized as before)
        panelsRef.current.forEach((panel) => {
          if (!panel) return;
          ScrollTrigger.create({
            trigger: panel,
            start: "top top",
            pin: true,
            pinSpacing: false,
          });

          gsap.fromTo(panel.querySelector('.panel-content'),
            { y: 100, opacity: 0 },
            { 
              y: 0, opacity: 1, 
              scrollTrigger: {
                trigger: panel,
                start: "top 80%",
                end: "top 20%",
                scrub: true
              }
            }
          );
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div className="bg-[#050505] text-white">
            
            {/* HERO ASSEMBLY SECTION */}
            <section ref={containerRef} className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050505] perspective-1000">
                
                {/* Background Grid Accent */}
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(45,212,191,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(45,212,191,0.05) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

                {/* Floating Code Tags */}
                <div ref={tagsContainerRef} className="absolute inset-0 z-10 pointer-events-none">
                    {tags.map((tag, i) => (
                        <div key={i} className="absolute text-turquoise-500/40 font-mono text-sm md:text-xl whitespace-nowrap">
                            {tag}
                        </div>
                    ))}
                </div>

                {/* The Assembly Target (Blueprint) */}
                <div 
                    ref={blueprintRef}
                    className="relative w-[300px] h-[450px] md:w-[600px] md:h-[400px] rounded-[30px] z-20 flex flex-col items-center justify-center p-8 overflow-hidden backdrop-blur-3xl shadow-[0_0_100px_rgba(45,212,191,0.1)]"
                >
                    {/* The Final UI (Appears at end of assembly) */}
                    <div ref={finalUIRef} className="absolute inset-0 flex flex-col p-10 opacity-0 pointer-events-none">
                        <div className="flex justify-between items-center mb-10">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                            </div>
                            <div className="w-24 h-4 bg-white/5 rounded-full" />
                        </div>
                        <div className="space-y-6">
                            <div className="h-12 w-full bg-turquoise-500/10 rounded-2xl border border-turquoise-500/20" />
                            <div className="grid grid-cols-2 gap-4">
                                <div className="h-32 bg-white/5 rounded-3xl" />
                                <div className="h-32 bg-white/5 rounded-3xl" />
                            </div>
                            <div className="h-20 w-3/4 bg-white/5 rounded-2xl mx-auto" />
                        </div>
                    </div>

                    {/* Initial Icon */}
                    <div className="flex flex-col items-center space-y-6 z-10 text-white/20">
                        <Code2 size={80} strokeWidth={1} />
                        <span className="text-[10px] tracking-[1em] font-black uppercase">Assembly Pending...</span>
                    </div>
                </div>

                {/* Titles (Appearing over the UI) */}
                <div className="absolute inset-x-0 bottom-24 text-center z-30 pointer-events-none">
                    <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-white uppercase italic">
                        FRONTEND <span className="text-turquoise-500">ENGINEERING</span>
                    </h1>
                </div>
            </section>

            {/* CONTENT PANELS */}
            <div className="relative z-40">
                {panelsData.map((panel, i) => (
                    <section 
                        key={i}
                        ref={el => panelsRef.current[i] = el}
                        style={{ zIndex: 10 + i }}
                        className="relative h-screen flex items-center justify-center overflow-hidden border-t border-white/5 bg-[#050505]"
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} opacity-40`} />
                        <div className="max-w-4xl px-6 text-center panel-content relative z-10 w-full">
                            <div className="mb-12 text-7xl">{panel.icon}</div>
                            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white">
                                <span className="text-turquoise-500 uppercase italic"># </span>{panel.title}
                            </h2>
                            <p className="text-xl md:text-2xl font-light text-white/60 leading-relaxed max-w-2xl mx-auto italic">
                                "{panel.description}"
                            </p>
                        </div>
                    </section>
                ))}
            </div>

            {/* FINAL CTA */}
            <div className="h-screen flex flex-col items-center justify-center bg-black relative z-50 overflow-hidden border-t border-white/10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-turquoise-500/5 blur-[200px] rounded-full" />
                
                <div className="relative z-10 text-center space-y-12">
                   <div className="flex justify-center gap-12 opacity-20">
                      <Layout size={40} />
                      <Monitor size={40} />
                      <Smartphone size={40} />
                      <MousePointer2 size={40} />
                   </div>
                   <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-white uppercase italic">
                      TASARIMI <span className="text-turquoise-500">CANLANDIRIN</span>
                   </h2>
                   <a href="#contact" className="inline-block px-12 py-5 rounded-full bg-turquoise-500 text-black font-black text-sm uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_50px_rgba(45,212,191,0.3)] hover:scale-110">
                       Mesaj Atın
                   </a>
                </div>
            </div>
        </div>
    );
};
