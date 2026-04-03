import React, { useEffect } from 'react';
import { ShieldCheck, FileText, UserCheck, Lock } from 'lucide-react';

export const KVKKPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-[#050505] text-white min-h-screen pt-32 pb-24 px-6 font-sans">
            <div className="max-w-4xl mx-auto space-y-16">
                
                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="inline-block p-4 rounded-2xl bg-turquoise-500/10 text-turquoise-500 mb-4">
                        <ShieldCheck size={48} />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">
                        KVKK <span className="text-turquoise-500">AYDINLATMA METNİ</span>
                    </h1>
                    <p className="text-white/40 font-light tracking-[0.3em] uppercase text-xs">6698 Sayılı Kanun Kapsamında</p>
                </div>

                {/* Content Sections */}
                <div className="space-y-12">
                    
                    <section className="glass p-8 md:p-12 rounded-[40px] border border-white/5 space-y-6">
                        <div className="flex items-center gap-4 text-turquoise-400">
                             <FileText size={24} />
                             <h2 className="text-2xl font-bold uppercase tracking-tight">1. VERİ SORUMLUSU</h2>
                        </div>
                        <p className="text-white/60 leading-relaxed font-light">
                            6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, kişisel verileriniz; veri sorumlusu olarak <strong className="text-white">ISTECSE STUDIO</strong> (“Şirket”) tarafından aşağıda açıklanan kapsamda işlenebilecektir.
                        </p>
                    </section>

                    <section className="glass p-8 md:p-12 rounded-[40px] border border-white/5 space-y-6">
                        <div className="flex items-center gap-4 text-turquoise-400">
                             <Lock size={24} />
                             <h2 className="text-2xl font-bold uppercase tracking-tight">2. KİŞİSEL VERİLERİN İŞLENME AMACI</h2>
                        </div>
                        <p className="text-white/60 leading-relaxed font-light">
                            Toplanan kişisel verileriniz, Şirketimiz tarafından sunulan ürün ve hizmetlerden sizleri faydalandırmak için gerekli çalışmaların iş birimlerimiz tarafından yapılması, ürün ve hizmetlerimizin beğeni, kullanım alışkanlıkları ve ihtiyaçlarınıza göre özelleştirilerek sizlere önerilmesi, Şirketimizin ticari ve iş stratejilerinin belirlenmesi ve uygulanması amaçlarıyla işlenmektedir.
                        </p>
                        <ul className="list-disc list-inside text-white/40 space-y-2 text-sm italic pl-4">
                            <li>İletişim faaliyetlerinin yürütülmesi</li>
                            <li>Müşteri ilişkileri yönetimi süreçlerinin planlanması</li>
                            <li>Sözleşme süreçlerinin takibi</li>
                        </ul>
                    </section>

                    <section className="glass p-8 md:p-12 rounded-[40px] border border-white/5 space-y-6">
                        <div className="flex items-center gap-4 text-turquoise-400">
                             <UserCheck size={24} />
                             <h2 className="text-2xl font-bold uppercase tracking-tight">3. İLGİLİ KİŞİNİN HAKLARI</h2>
                        </div>
                        <p className="text-white/60 leading-relaxed font-light italic">
                            Kanun’un 11. maddesi uyarınca veri sahipleri;
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-light text-white/50">
                            <div className="p-4 bg-white/5 rounded-2xl">Kişisel veri işlenip işlenmediğini öğrenme</div>
                            <div className="p-4 bg-white/5 rounded-2xl">Kişisel verileri işlenmişse buna ilişkin bilgi talep etme</div>
                            <div className="p-4 bg-white/5 rounded-2xl">Kişisel verilerin işlenme amacını öğrenme</div>
                            <div className="p-4 bg-white/5 rounded-2xl">Verilerin düzeltilmesini veya silinmesini isteme</div>
                        </div>
                        <p className="text-white/30 text-xs mt-6">
                            Haklarınızı kullanmak için <a href="mailto:istecse.official@gmail.com" className="underline text-turquoise-500">istecse.official@gmail.com</a> adresinden bizimle iletişime geçebilirsiniz.
                        </p>
                    </section>
                </div>

                {/* Footer Note */}
                <div className="text-center pt-12 border-t border-white/5">
                    <p className="text-[10px] text-white/20 uppercase tracking-[0.5em]">Son Güncelleme: 03.04.2026 | ISTECSE STUDIO</p>
                </div>
            </div>
        </div>
    );
};
