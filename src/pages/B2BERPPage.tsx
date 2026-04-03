import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Database, LayoutGrid, BarChart3, ShieldCheck, Zap, Globe, Share2, Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const modules = [
  {
    title: "Stok & Depo Yönetimi",
    desc: "RFID entegrasyonlu, anlık takip ve akıllı kritik seviye uyarıları ile kayıpsız operasyon.",
    icon: Layers,
    stats: "99.9% Doğruluk"
  },
  {
    title: "Finans & Muhasebe",
    desc: "E-fatura senkronize, bütçe planlamalı ve otomatik raporlama özellikli dijital muhasebe omurgası.",
    icon: Database,
    stats: "ROI +45% Artış"
  },
  {
    title: "CRM & Müşteri İlişkileri",
    desc: "Müşteri yolculuğunu uçtan uca takip eden, yapay zeka destekli satış tahminleme modülü.",
    icon: Share2,
    stats: "+30% Müşteri Sadakati"
  },
  {
    title: "İK & Personel Takibi",
    desc: "Performans metrikleri, bordrolama ve dijital özlük dosyalarıyla tam entegre insan kaynağı.",
    icon: LayoutGrid,
    stats: "Sıfır Operasyonel Hata"
  }
];

export const B2BERPPage = () => {
    const pageRef = useRef<HTMLDivElement>(null);
    const coreRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);

        // Core Rotation & Pulse
        gsap.to(coreRef.current, {
            rotateY: 360,
            duration: 20,
            repeat: -1,
            ease: "none"
        });

        // Staggered Modules Reveal
        gsap.fromTo(".mod-card", 
            { x: -50, opacity: 0, rotateY: 30 },
            { 
               x: 0, 
               opacity: 1, 
               rotateY: 0, 
               stagger: 0.2, 
               duration: 1, 
               ease: "power3.out",
               scrollTrigger: {
                    trigger: ".modules-grid",
                    start: "top 75%",
               }
            }
        );

        // Vertical "Backbone" Line Animation
        gsap.fromTo(".backbone-line",
            { height: 0 },
            { 
                height: "100%", 
                duration: 3, 
                ease: "none",
                scrollTrigger: {
                    trigger: pageRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1
                }
            }
        );
    }, []);

    return (
        <div ref={pageRef} className="bg-[#050505] text-white min-h-screen relative overflow-hidden font-sans">
            
            {/* THE BACKBONE (CENTRAL PULSING LINE) */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-white/5 z-0 pointer-events-none">
                <div className="backbone-line w-full bg-gradient-to-b from-purple-500 via-turquoise-500 to-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.5)]" />
            </div>

            {/* HERO: THE POWER CORE */}
            <section className="relative h-screen flex flex-col items-center justify-center px-6">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-purple-500/10 blur-[150px] rounded-full" />
                
                <div 
                    ref={coreRef}
                    className="w-48 h-48 md:w-64 md:h-64 mb-12 relative preserve-3d"
                >
                    <div className="absolute inset-0 border-4 border-purple-500/30 rounded-[40px] animate-pulse" />
                    <div className="absolute inset-4 border-2 border-turquoise-500/20 rounded-[30px] rotate-45" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Zap size={80} className="text-purple-500 drop-shadow-[0_0_30px_rgba(168,85,247,0.8)]" />
                    </div>
                </div>

                <div className="text-center z-10 max-w-5xl">
                   <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-tight mb-8">
                      DİJİTAL <span className="text-purple-500">OMURGA</span> <br /> SİSTEMLERİ
                   </h1>
                   <p className="text-xl md:text-2xl font-light text-white/40 max-w-2xl mx-auto italic leading-relaxed">
                      "İşletmenizin tüm sinir ağlarını tek bir merkezden yönetin. ISTECSE ile ERP artık bir yazılım değil, işletmenizin gücü."
                   </p>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/20">
                    <div className="text-[10px] tracking-[0.5em] font-black uppercase">Sistem Akışına Kaydır</div>
                    <div className="w-px h-16 bg-white/10 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-purple-500 animate-scroll-line" />
                    </div>
                </div>
            </section>

            {/* MODULES SECTION */}
            <section className="relative py-32 px-6 z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-24 flex items-end justify-between">
                        <div className="max-w-2xl">
                           <div className="text-purple-500 font-black text-xs uppercase tracking-[0.5em] mb-4">Mühendislik Harikası</div>
                           <h2 className="text-4xl md:text-6xl font-black tracking-tighter italic uppercase">SENKRONİZE MODÜLLER</h2>
                        </div>
                        <div className="hidden lg:block text-right">
                           <BarChart3 size={60} className="text-white/5 ml-auto" />
                        </div>
                    </div>

                    <div className="modules-grid grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        {modules.map((m, i) => {
                            const Icon = m.icon;
                            return (
                                <div key={i} className="mod-card group relative">
                                    <div className="glass p-10 md:p-14 rounded-[50px] border border-white/5 hover:border-purple-500/30 transition-all duration-700 h-full flex flex-col justify-between">
                                        <div className="space-y-8">
                                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-black transition-all">
                                                <Icon size={32} />
                                            </div>
                                            <h3 className="text-3xl font-black italic tracking-tighter uppercase">{m.title}</h3>
                                            <p className="text-lg text-white/40 font-light leading-relaxed">{m.desc}</p>
                                        </div>
                                        <div className="mt-12 pt-8 border-t border-white/5 flex justify-between items-center px-2 text-[10px] tracking-widest font-black uppercase text-purple-500">
                                            <span>Sistem Metrikleri</span>
                                            <span className="text-white bg-purple-500 px-3 py-1 rounded-full">{m.stats}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* DATA FLOW SEC */}
            <section className="relative py-32 px-6 bg-[#080808]">
                <div className="max-w-7xl mx-auto text-center space-y-12">
                    <div className="inline-block p-4 rounded-full bg-purple-500/10 text-purple-500 mb-8 border border-purple-500/20">
                         <ShieldCheck size={40} />
                    </div>
                    <h2 className="text-4xl md:text-7xl font-black tracking-tight italic uppercase max-w-4xl mx-auto">
                       MİLYONLARCA VERİ, <br /> <span className="text-purple-500">SIFIR HATA.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-white/30 max-w-2xl mx-auto font-light leading-relaxed italic">
                       ISTECSE'nin özel algoritmaları, işletmenizin en yoğun anında bile veri trafiğini optimize ederek %99.9 çalışma süresi (uptime) garantisi verir.
                    </p>
                    
                    {/* Abstract Cloud Arch visual */}
                    <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { l: "Global Dağıtım", v: "AWS / Azure" },
                            { l: "Güvenlik", v: "SSL / AES-256" },
                            { l: "Yedekleme", v: "Anlık / Cloud" },
                            { l: "Entegrasyon", v: "REST API" }
                        ].map((d, i) => (
                            <div key={i} className="p-8 glass rounded-3xl border border-white/5 space-y-3">
                                <div className="text-[10px] text-white/20 uppercase tracking-widest font-bold">{d.l}</div>
                                <div className="text-lg font-black text-purple-400">{d.v}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTACT REDIRECT */}
            <section className="py-32 px-6 relative">
                 <div className="max-w-4xl mx-auto glass p-16 md:p-24 rounded-[60px] border border-purple-500/20 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent pointer-events-none" />
                    <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-8 relative z-10">
                       DEVLER <br /> <span className="text-purple-500">SİSTEMLE</span> YÖNETİLİR
                    </h2>
                    <p className="mb-12 text-white/40 font-light italic relative z-10">İşletmenizin dijital devrimini başlatmak için bir sinyal uzağınızdayız.</p>
                    <a href="/#contact" className="relative z-10 inline-block px-12 py-5 rounded-full bg-purple-500 text-black font-black text-sm uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_50px_rgba(168,85,247,0.3)] hover:scale-110">
                        Sinyal Gönder
                    </a>
                 </div>
            </section>

        </div>
    );
};
