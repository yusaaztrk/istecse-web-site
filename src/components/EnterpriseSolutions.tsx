import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { LayoutGrid, Users, ArrowRight, Database, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const solutions = [
  {
    title: "B2B & ERP SİSTEMLERİ",
    description: "İşletmenizin dijital omurgasını (backbone) inşa ediyoruz. Stok, finans ve CRM süreçlerinizi tek bir akıllı panelden, asil bir verimlilikle yönetin.",
    icon: Database,
    id: "b2b-erp",
    link: "/b2b-erp"
  },
  {
    title: "B2C PLATFORMLARI",
    description: "Milyonlarca son kullanıcıya hitap eden, yüksek performanslı ve kusursuz ödeme altyapılı platformlar. Markanızı dijital pazarın asil lideri yapın.",
    icon: Users,
    id: "b2c",
    link: "/b2c"
  }
];

export const EnterpriseSolutions = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        gsap.fromTo(".ent-card", 
            { y: 50, opacity: 0 },
            { 
               y: 0, 
               opacity: 1, 
               stagger: 0.2, 
               duration: 1, 
               ease: "power4.out",
               scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
               }
            }
        );
    }, []);

    return (
        <section id="enterprise" ref={sectionRef} className="relative py-24 px-6 bg-[#050505] overflow-hidden border-t border-white/5">
            {/* Ambient Purple Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-500/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header Section (Same as Mobile/Graphic) */}
                <div className="text-center mb-20">
                   <h2 className="text-4xl md:text-8xl font-black tracking-tighter text-white uppercase italic leading-none mb-6">
                      KURUMSAL <span className="text-purple-500 italic">ÇÖZÜMLER</span>
                   </h2>
                   <div className="flex items-center justify-center gap-4">
                      <div className="h-px w-12 bg-white/10" />
                      <p className="text-white/30 text-xs font-light tracking-[0.5em] uppercase italic">The Enterprise Software Power</p>
                      <div className="h-px w-12 bg-white/10" />
                   </div>
                </div>

                {/* Cards Grid (Same as Services Design) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {solutions.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <div 
                                key={i}
                                className="ent-card group relative h-full cursor-pointer"
                            >
                                <div className="glass relative h-full p-10 md:p-14 rounded-[50px] border border-white/5 overflow-hidden transition-all duration-700 hover:border-purple-500/30 hover:scale-[1.03] group-hover:shadow-[0_0_50px_rgba(168,85,247,0.1)]">
                                    
                                    {/* Purple Glow (Hover) */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                    
                                    <div className="relative z-10 flex flex-col justify-between h-full space-y-12">
                                        <div className="space-y-8">
                                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-black transition-all duration-500">
                                                <Icon size={32} />
                                            </div>
                                            <h3 className="text-2xl md:text-4xl font-black text-white italic tracking-tighter uppercase leading-none">
                                                {s.title}
                                            </h3>
                                            <p className="text-white/40 font-light leading-relaxed max-w-sm italic">
                                                {s.description}
                                            </p>
                                        </div>

                                        <Link 
                                            to={s.link || "#"}
                                            className="flex items-center gap-4 text-purple-400 font-black text-[10px] uppercase tracking-[0.3em] group-hover:translate-x-2 transition-all hover:text-white"
                                        >
                                            <span>Sistemi İnşâ Et</span> 
                                            <ArrowRight size={18} />
                                        </Link>
                                    </div>

                                    {/* Corner Decorative Chip */}
                                    <div className="absolute top-10 right-10 text-purple-500/20 group-hover:text-purple-500/40 transition-colors">
                                        <ShieldCheck size={40} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Background Labels */}
            <div className="absolute top-0 right-0 text-[10vw] font-black italic text-purple-500/5 uppercase select-none pointer-events-none translate-x-1/2">YAZILIM</div>
            <div className="absolute bottom-0 left-0 text-[10vw] font-black italic text-white/5 uppercase select-none pointer-events-none -translate-x-1/2">SİSTEM</div>
        </section>
    );
};
