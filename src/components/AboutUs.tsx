import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rocket, Target, Heart, Shield, Telescope, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    title: "İstecse: Yenilikçi Teknoloji",
    description: "Yaratıcılığı ve teknik uzmanlığı harmanlayarak, işletmeleri güçlendiren ve kullanıcı deneyimlerini geliştiren üstün dijital çözümler sunuyoruz.",
    icon: Zap,
    side: 'left'
  },
  {
    title: "Yolculuğun Başlangıcı",
    description: "İnovasyon sınırlarını zorlamak ve teknoloji ile insan etkileşimi arasındaki boşluğu doldurmak vizyonuyla yola çıktık.",
    icon: Rocket,
    side: 'right'
  },
  {
    title: "İş Birliği ve Tutku",
    description: "Teknoloji meraklılarından ve yaratıcı zihinlerden oluşan ekibimizle, müşterilerimizin fikirlerini hayata geçirmek için omuz omuza çalışıyoruz.",
    icon: Heart,
    side: 'left'
  },
  {
    title: "Güvenilir Ortağınız",
    description: "İnovasyon, güvenilirlik ve mükemmeliyet; sadece bir hizmet sağlayıcı değil, teknolojideki en güvenilir yol arkadaşınızız.",
    icon: Shield,
    side: 'right'
  },
  {
    title: "Misyonumuz",
    description: "Müşterilerimizin iş süreçlerini kolaylaştırmak ve dijital dönüşümlerine en yüksek kalite standartlarıyla katkıda bulunmak.",
    icon: Target,
    side: 'left'
  },
  {
    title: "Vizyonumuz",
    description: "Teknoloji dünyasında global ölçekte öncü, sürdürülebilir büyüme ile topluma değer katan yenilikçi bir lider olmak.",
    icon: Telescope,
    side: 'right'
  }
];

export const AboutUs = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const milestoneRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        // Vertical Line Growing Animation
        gsap.fromTo(lineRef.current,
            { scaleY: 0 },
            {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 60%',
                    end: 'bottom 80%',
                    scrub: 1
                }
            }
        );

        // Milestone Cards Animation
        milestoneRefs.current.forEach((el, i) => {
            if (!el) return;
            const side = milestones[i].side;
            
            gsap.fromTo(el,
                { 
                    x: side === 'left' ? -100 : 100, 
                    opacity: 0,
                    scale: 0.8
                },
                {
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        end: 'top 60%',
                        scrub: 1
                    }
                }
            );

            // Pulse effect for the dot on the line
            gsap.fromTo(el.querySelector('.milestone-dot'),
                { scale: 0, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        end: 'top 60%',
                        scrub: 0.5
                    }
                }
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section id="about" ref={sectionRef} className="relative py-32 px-6 bg-[#050505] overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/4 left-10 w-[30vw] h-[30vw] bg-turquoise-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 right-10 w-[30vw] h-[30vw] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative">
                {/* Section Header */}
                <div className="text-center mb-24">
                   <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase italic leading-none mb-6">
                      HAKKIMIZDA
                   </h2>
                   <p className="text-xl text-white/40 font-light tracking-widest uppercase">Geleceği Birlikte İnşa Edelim</p>
                </div>

                {/* Timeline Container */}
                <div className="relative min-h-[1000px]">
                    {/* The Center Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-white/5 overflow-hidden hidden md:block">
                        <div ref={lineRef} className="w-full h-full bg-gradient-to-b from-turquoise-400 via-purple-500 to-turquoise-400 origin-top" />
                    </div>

                    {/* Milestones */}
                    <div className="space-y-24 md:space-y-0 relative">
                        {milestones.map((m, i) => {
                            const Icon = m.icon;
                            return (
                                <div 
                                    key={i} 
                                    ref={el => milestoneRefs.current[i] = el}
                                    className={`flex flex-col md:flex-row items-center justify-between w-full md:min-h-[250px] ${m.side === 'right' ? 'md:flex-row-reverse' : ''}`}
                                >
                                    {/* Content Card */}
                                    <div className={`w-full md:w-[45%] group`}>
                                        <div className="glass p-8 rounded-[40px] border border-white/5 hover:border-turquoise-500/30 transition-all duration-500 relative overflow-hidden">
                                           <div className="absolute top-0 right-0 w-32 h-32 bg-turquoise-500/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-turquoise-500/10 transition-colors" />
                                           
                                           <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-turquoise-500 group-hover:text-black transition-all duration-500`}>
                                              <Icon size={28} className="text-turquoise-400 group-hover:text-black" />
                                           </div>
                                           
                                           <h3 className="text-2xl font-bold text-white mb-4 tracking-tight uppercase">{m.title}</h3>
                                           <p className="text-white/50 font-light leading-relaxed">
                                              {m.description}
                                           </p>
                                        </div>
                                    </div>

                                    {/* The Center Dot */}
                                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                                        <div className="milestone-dot w-5 h-5 rounded-full bg-black border-4 border-turquoise-500 shadow-[0_0_20px_rgba(45,212,191,0.5)] z-10" />
                                    </div>

                                    {/* Spacer for the other side */}
                                    <div className="hidden md:block w-[45%]" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Bottom Call to Action */}
            <div className="mt-32 text-center relative z-10">
                <div className="inline-block p-1 rounded-full bg-gradient-to-r from-turquoise-500 to-purple-500">
                    <button className="px-12 py-4 rounded-full bg-[#050505] text-white font-bold hover:bg-transparent transition-all duration-300">
                       PROJE BAŞLATALIM
                    </button>
                </div>
            </div>
        </section>
    );
};
