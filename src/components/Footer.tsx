import React from 'react';
import { Phone, Mail, Instagram, Linkedin, MessageCircle, ArrowUpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-32 pb-12 px-6 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Massive Background Logo Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[25vw] font-black italic text-turquoise-500/[0.02] uppercase select-none pointer-events-none whitespace-nowrap">
        ISTECSE
      </div>

      {/* Turquoise Bottom Glow */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-turquoise-500 to-transparent shadow-[0_-20px_50px_rgba(45,212,191,0.3)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          {/* 1. BRAND COLUMN */}
          <div className="space-y-8">
            <div className="text-3xl font-black tracking-tighter text-white uppercase italic">
              istec<span className="text-turquoise-500">se</span>
            </div>
            <p className="text-white/40 font-light leading-relaxed italic pr-4">
              "İsteğinizi söyleyin, istecse gerçekleştirsin! Hayallerinizi ve isteklerinizi son teknoloji ve elit tasarımla gerçeğe dönüştüren dijital ortağınız."
            </p>
            <button 
                onClick={scrollToTop}
                className="group flex items-center gap-3 text-[10px] text-turquoise-500 uppercase font-black tracking-[0.3em] hover:text-white transition-all"
            >
                Başa Dön <ArrowUpCircle size={18} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          {/* 2. SERVICES COLUMN */}
          <div className="space-y-8">
            <h4 className="text-sm border-l-2 border-turquoise-500 pl-4 font-black text-white uppercase tracking-widest">Hizmetlerimiz</h4>
            <ul className="space-y-4 text-white/40 text-sm font-light">
               <li className="hover:text-turquoise-400 transition-colors cursor-pointer flex items-center gap-2 group">
                 <span className="w-0 group-hover:w-4 h-px bg-turquoise-500 transition-all" /> Web Geliştirme
               </li>
               <li className="hover:text-turquoise-400 transition-colors cursor-pointer flex items-center gap-2 group">
                 <span className="w-0 group-hover:w-4 h-px bg-turquoise-500 transition-all" /> Mobil Uygulama
               </li>
               <li className="hover:text-turquoise-400 transition-colors cursor-pointer flex items-center gap-2 group">
                 <span className="w-0 group-hover:w-4 h-px bg-turquoise-500 transition-all" /> Grafik Tasarım
               </li>
               <li className="hover:text-turquoise-400 transition-colors cursor-pointer flex items-center gap-2 group">
                 <span className="w-0 group-hover:w-4 h-px bg-turquoise-500 transition-all" /> E-Ticaret Çözümleri
               </li>
               <li className="hover:text-turquoise-400 transition-colors cursor-pointer flex items-center gap-2 group">
                 <span className="w-0 group-hover:w-4 h-px bg-turquoise-500 transition-all" /> Sosyal Medya & SEO
               </li>
            </ul>
          </div>

          {/* 3. QUICK LINKS COLUMN */}
          <div className="space-y-8">
            <h4 className="text-sm border-l-2 border-turquoise-500 pl-4 font-black text-white uppercase tracking-widest">Hızlı Erişim</h4>
            <ul className="space-y-4 text-white/40 text-sm font-light">
               <li><a href="#hero" className="hover:text-turquoise-400 transition-colors">Anasayfa</a></li>
               <li><a href="#services" className="hover:text-turquoise-400 transition-colors">Hizmetler</a></li>
               <li><a href="#about" className="hover:text-turquoise-400 transition-colors">Hakkımızda</a></li>
               <li><a href="#faq" className="hover:text-turquoise-400 transition-colors">S.S.S</a></li>
               <li><a href="#contact" className="hover:text-turquoise-400 transition-colors">İletişim</a></li>
            </ul>
          </div>

          {/* 4. CONTACT DIRECT COLUMN */}
          <div className="space-y-8">
            <h4 className="text-sm border-l-2 border-turquoise-500 pl-4 font-black text-white uppercase tracking-widest">Direkt İletişim</h4>
            <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-turquoise-500 group-hover:text-black transition-all">
                        <Phone size={18} />
                    </div>
                    <a href="tel:+905378266827" className="text-sm text-white/60 hover:text-white transition-colors">+90 537 826 6827</a>
                </div>
                <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-turquoise-500 group-hover:text-black transition-all">
                        <Mail size={18} />
                    </div>
                    <a href="mailto:istecse.official@gmail.com" className="text-sm text-white/60 hover:text-white transition-colors">istecse.official@gmail.com</a>
                </div>
                <div className="flex gap-4 pt-4">
                    <a href="#" className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center hover:bg-turquoise-500 hover:text-black transition-all"><Instagram size={18} /></a>
                    <a href="#" className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center hover:bg-turquoise-500 hover:text-black transition-all"><Linkedin size={18} /></a>
                    <a href="https://wa.me/905378266827" className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center hover:bg-turquoise-500 hover:text-black transition-all"><MessageCircle size={18} /></a>
                </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 font-sans">
          <div className="text-[10px] text-white/20 uppercase tracking-[0.4em]">
            &copy; 2026 istecse studio. Tüm Hakları Saklıdır.
          </div>
          <div className="flex gap-12 text-[10px] text-white/20 uppercase tracking-[0.2em] font-bold">
            <Link to="/kvkk" className="hover:text-turquoise-500 transition-colors cursor-pointer">KVKK</Link>
            <Link to="/privacy" className="hover:text-turquoise-500 transition-colors cursor-pointer">Gizlilik Politikası</Link>
            <span className="hover:text-turquoise-500 transition-colors cursor-pointer">Çerezler</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
