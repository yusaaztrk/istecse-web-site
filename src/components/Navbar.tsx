import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.5 }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-[110] px-6 py-4 flex justify-between items-center glass border-b border-white/5"
    >
      <Link to="/" className="text-2xl font-bold tracking-tighter text-white no-underline cursor-pointer group">
        istec<span className="text-turquoise-500 group-hover:text-white transition-colors duration-500">se</span>
      </Link>
      <div className="hidden md:flex gap-8 text-[11px] font-black uppercase tracking-[0.2em]">
        <a href="/#hero" className="text-white/60 hover:text-turquoise-400 transition-colors">Anasayfa</a>
        <a href="/#services" className="text-white/60 hover:text-turquoise-400 transition-colors">Hizmetlerimiz</a>
        <a href="/#about" className="text-white/60 hover:text-turquoise-400 transition-colors">Hakkımızda</a>
        <a href="/#faq" className="text-white/60 hover:text-turquoise-400 transition-colors">S.S.S</a>
        <a href="/#referanslar" className="text-white/60 hover:text-turquoise-400 transition-colors">Referanslarımız</a>
      </div>
      <a href="/#contact" className="px-5 py-2 rounded-full bg-turquoise-500 text-black font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all glow-turquoise cursor-pointer">
        Bize Ulaşın
      </a>
    </nav>
  );
};
