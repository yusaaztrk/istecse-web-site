import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart, Zap, ShieldCheck, Smartphone, Users, Globe, BarChart, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const b2cFeatures = [
    {
        title: "Sınırsız Ölçeklenebilirlik",
        desc: "Saniyede binlerce siparişi ve milyonlarca anlık ziyaretçiyi, milisaniyeler içinde kusursuz karşılayan bulut altyapılar.",
        icon: Users,
        highlight: "1M+ Anlık Kullanıcı"
    },
    {
        title: "Güvenli Ödeme Deneyimi",
        desc: "PCI-DSS uyumlu, tüm bankalarla entegre ve tek tıkla ödeme kolaylığı sunan asil satış tünelleri.",
        icon: ShieldCheck,
        highlight: "SSS / AES-256 Veri Korumu"
    },
    {
        title: "Mobil Öncelikli (Mobile First)",
        desc: "Kullanıcıların %80'inden fazlasının mobil olduğunu biliyoruz. Her cihazda uygulama hissi veren PWA destekli yapılar.",
        icon: Smartphone,
        highlight: "App-Like Experience"
    },
    {
        title: "Maksimum Dönüşüm (CRO)",
        desc: "İstatistiklere dayalı UX tasarımlarıyla, ziyaretçileri sadık müşterilere dönüştüren psikolojik satış tetikleyicileri.",
        icon: BarChart,
        highlight: "ROI ++ Artış"
    }
];

export const B2CPage = () => {
    const pageRef = useRef<HTMLDivElement>(null);
    const speedLinesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);

        // Speed Lines Background Animation
        gsap.to(".speed-line", {
            y: "100vh",
            stagger: {
                each: 0.1,
                repeat: -1
            },
            duration: 1.5,
            ease: "none"
        });

        // Cards Reveal
        gsap.fromTo(".b2c-card", 
            { y: 80, opacity: 0 },
            { 
               y: 0, 
               opacity: 1, 
               stagger: 0.15, 
               duration: 0.8, 
               ease: "power2.out",
               scrollTrigger: {
                    trigger: ".b2c-grid",
                    start: "top 80%",
               }
            }
        );
    }, []);

    return (
        <div ref={pageRef} className="bg-[#050505] text-white min-h-screen relative overflow-hidden font-sans">
            
            {/* SPEED LINES LAYER (Velocity) */}
            <div ref={speedLinesRef} className="absolute inset-0 z-0 pointer-events-none opacity-20">
                {[...Array(20)].map((_, i) => (
                    <div 
                        key={i} 
                        className="speed-line absolute w-px h-[200px] bg-gradient-to-t from-transparent via-turquoise-400 to-transparent"
                        style={{ left: `${Math.random() * 100}%`, top: `-${Math.random() * 100}%` }}
                    />
                ))}
            </div>

            {/* HERO SECTION */}
            <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-turquoise-500/5 blur-[180px] rounded-full" />
                
                <div className="relative mb-12 animate-bounce-slow">
                   <div className="w-40 h-40 md:w-56 md:h-56 rounded-full border-2 border-turquoise-500/30 flex items-center justify-center relative">
                      <div className="absolute inset-0 bg-turquoise-500/10 rounded-full blur-2xl" />
                      <Rocket size={80} className="text-turquoise-500 drop-shadow-[0_0_40px_rgba(45,212,191,0.8)]" />
                   </div>
                   {/* Orbiting Elements */}
                   <div className="absolute -top-4 -right-4 w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center animate-spin-slow">
                      <ShoppingCart size={24} />
                   </div>
                </div>

                <div className="z-10">
                   <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none mb-8">
                       MİLYONLARI <br /> <span className="text-turquoise-500">MARKANIZLA</span> <br /> BULUŞTURUN
                   </h1>
                   <p className="text-xl md:text-2xl font-light text-white/40 max-w-2xl mx-auto italic">
                       "Hız, Ölçek ve Kusursuz Deneyim. B2C'de ISTECSE ile pazarın asil lideri olun."
                   </p>
                </div>
            </section>

            {/* FEATURES GRID */}
            <section className="relative py-32 px-6 z-10 bg-[#080808]/50 backdrop-blur-3xl">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-20 text-center lg:text-left">
                        <div className="text-turquoise-500 font-bold text-xs uppercase tracking-[0.5em] mb-4 flex items-center justify-center lg:justify-start gap-3">
                           <div className="h-px w-10 bg-turquoise-500" />
                           PAZAR GÜCÜ
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tighter italic uppercase">B2C <span className="text-turquoise-500">EKOSİSTEMİMİZ</span></h2>
                    </div>

                    <div className="b2c-grid grid grid-cols-1 md:grid-cols-2 gap-8">
                        {b2cFeatures.map((f, i) => {
                            const Icon = f.icon;
                            return (
                                <div key={i} className="b2c-card group">
                                    <div className="glass p-10 md:p-14 rounded-[60px] border border-white/5 hover:border-turquoise-500/30 transition-all duration-700 h-full">
                                        <div className="flex items-center gap-6 mb-10">
                                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-turquoise-500 group-hover:bg-turquoise-500 group-hover:text-black transition-all">
                                                <Icon size={32} />
                                            </div>
                                            <div className="text-xs font-black uppercase tracking-widest bg-white/5 px-4 py-1 rounded-full text-white/40">
                                                {f.highlight}
                                            </div>
                                        </div>
                                        <h3 className="text-3xl font-black italic tracking-tighter uppercase mb-6">{f.title}</h3>
                                        <p className="text-lg text-white/40 font-light leading-relaxed mb-4">{f.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* THE DOMINANCE SEC (3D SENSE) */}
            <section className="relative py-32 px-6 overflow-hidden">
                <div className="max-w-5xl mx-auto text-center space-y-12 relative z-10">
                    <h2 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter py-4">
                       PAZARI <span className="text-turquoise-500 underline decoration-white/10 underline-offset-[10px]">İSTİLA</span> EDİN
                    </h2>
                    <p className="text-xl md:text-2xl text-white/30 font-light leading-relaxed max-w-3xl mx-auto italic">
                       Sıradan bir site değil, markanızın geleceğini inşa eden yüksek performanslı bir dijital satış makinesi.
                    </p>
                    
                    <div className="pt-20 flex flex-wrap justify-center gap-12 text-white/10 uppercase font-black text-2xl md:text-5xl select-none">
                        <span className="hover:text-turquoise-500 transition-colors">Ölçek</span>
                        <span className="hover:text-turquoise-500 transition-colors">Yatırım</span>
                        <span className="hover:text-turquoise-500 transition-colors">Global</span>
                        <span className="hover:text-turquoise-500 transition-colors">Büyüme</span>
                    </div>
                </div>
                
                {/* Massive Watermark */}
                <div className="absolute center text-[30vw] font-black text-white/[0.02] uppercase pointer-events-none -bottom-20 left-1/2 -translate-x-1/2">
                   LEADER
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="py-32 px-6 relative">
                 <div className="max-w-5xl mx-auto bg-gradient-to-br from-turquoise-500 to-turquoise-800 p-1 rounded-[60px]">
                    <div className="bg-[#050505] rounded-[59px] p-16 md:p-24 text-center">
                        <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-8">
                           GLOBAL <br /> <span className="text-turquoise-500">PAZAR</span> SİZİ BEKLİYOR
                        </h2>
                        <a href="/#contact" className="inline-block px-12 py-5 rounded-full bg-white text-black font-black text-sm uppercase tracking-widest hover:bg-turquoise-500 transition-all hover:scale-110">
                            Sinyali Gönder
                        </a>
                    </div>
                 </div>
            </section>

        </div>
    );
};
