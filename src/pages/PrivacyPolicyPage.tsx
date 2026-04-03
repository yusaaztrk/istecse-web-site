import React, { useEffect } from 'react';
import { Eye, Shield, Globe, Lock, Info } from 'lucide-react';

export const PrivacyPolicyPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-[#050505] text-white min-h-screen pt-32 pb-24 px-6 font-sans">
            <div className="max-w-4xl mx-auto space-y-16">
                
                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="inline-block p-4 rounded-2xl bg-turquoise-500/10 text-turquoise-500 mb-4">
                        <Eye size={48} />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">
                        GİZLİLİK <span className="text-turquoise-500">POLİTİKASI</span>
                    </h1>
                    <p className="text-white/40 font-light tracking-[0.3em] uppercase text-xs">Dijital Varlıklarınız Güvende</p>
                </div>

                {/* Content Sections */}
                <div className="space-y-12">
                    
                    <section className="glass p-8 md:p-12 rounded-[40px] border border-white/5 space-y-6">
                        <div className="flex items-center gap-4 text-turquoise-400">
                             <Shield size={24} />
                             <h2 className="text-2xl font-bold uppercase tracking-tight">1. VERİ SİYASETİMİZ</h2>
                        </div>
                        <p className="text-white/60 leading-relaxed font-light font-sans text-lg">
                            <strong className="text-white font-black italic uppercase">ISTECSE STUDIO</strong> olarak gizliliğinize büyük önem veriyoruz. Kişisel verilerinizin korunması ve güvenliği bizim için en önemli önceliktir.
                        </p>
                    </section>

                    <section className="glass p-8 md:p-12 rounded-[40px] border border-white/5 space-y-6">
                        <div className="flex items-center gap-4 text-turquoise-400">
                             <Globe size={24} />
                             <h2 className="text-2xl font-bold uppercase tracking-tight">2. TOPLANAN VERİLER</h2>
                        </div>
                        <p className="text-white/60 leading-relaxed font-light">
                            Hizmetlerimizden yararlandığınızda aşağıdaki verileriniz toplanabilmektedir:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-white/5 rounded-2xl text-xs md:text-sm font-light text-white/40">
                                <strong className="text-turquoise-400 uppercase tracking-widest block mb-1">Kimlik Bilgileri</strong>
                                Adınız, Soyadınız
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl text-xs md:text-sm font-light text-white/40">
                                <strong className="text-turquoise-400 uppercase tracking-widest block mb-1">İletişim Bilgileri</strong>
                                E-posta adresi, telefon numarası
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl text-xs md:text-sm font-light text-white/40">
                                <strong className="text-turquoise-400 uppercase tracking-widest block mb-1">Teknik Veriler</strong>
                                IP adresi, çerezler (cookies)
                            </div>
                        </div>
                    </section>

                    <section className="glass p-8 md:p-12 rounded-[40px] border border-white/5 space-y-6">
                        <div className="flex items-center gap-4 text-turquoise-400">
                             <Lock size={24} />
                             <h2 className="text-2xl font-bold uppercase tracking-tight">3. VERİ SAKLAMA VE GÜVENLİK</h2>
                        </div>
                        <p className="text-white/60 leading-relaxed font-light italic">
                            Toplanan tüm kişisel veriler, en son teknoloji şifreleme yöntemleriyle korunmakta olup Şirketimiz bünyesindeki güvenli sunucularda yasal süreler dahilinde saklanmaktadır. Herhangi bir sızıntı veya yetkisiz erişim tespit edilmesi durumunda KVKK gereği 72 saat içerisinde yetkili mercilere bildirim yapılmaktadır.
                        </p>
                    </section>
                </div>

                {/* Footer Note */}
                <div className="text-center pt-12 border-t border-white/5 italic space-y-4">
                    <div className="flex items-center justify-center gap-2 text-turquoise-500/40">
                         <Info size={16} />
                         <span className="text-xs uppercase tracking-widest font-black">Bilgilendirme Paneli</span>
                    </div>
                    <p className="text-[10px] text-white/20 uppercase tracking-[0.5em]">Son Güncelleme: 03.04.2026 | ISTECSE STUDIO</p>
                </div>
            </div>
        </div>
    );
};
