import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, CreditCard, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

const graphicServices = [
  {
    title: 'Logo Tasarımı',
    description: 'Markanızın kimliğini ve vizyonunu yansıtan, özgün, akılda kalıcı ve zamansız logo tasarımları.',
    icon: Palette,
  },
  {
    title: 'Kartvizit Tasarımı',
    description: 'Profesyonel ağınızı güçlendiren, markanızın prestijini yansıtan şık ve etkileyici kartvizit detayları.',
    icon: CreditCard,
  },
  {
    title: 'Broşür Tasarımı',
    description: 'Ürün ve hizmetlerinizi en doğru görsel dille anlatan, dikkat çekici ve bilgilendirici kurumsal broşürler.',
    icon: BookOpen,
  }
];

const designSnippets = [
    'Vector Graphics',
    'CMYK Color Mode',
    'Typography Rules',
    'Visual Identity',
    'Golden Ratio',
    'Layer Masking',
    'Bezier Curves',
    'Pantone Matching',
    'Grid System',
    'Negative Space',
    'Resolution 300DPI',
    'Bleed Margin',
    'SVG Export',
    'Branding Guide',
    'Iconography',
    'User Psychology',
    'Color Theory'
];

const expandedSnippets = [...designSnippets, ...designSnippets];

const down = 'M0-0.3C0-0.3,464,156,1139,156S2278-0.3,2278-0.3V683H0V-0.3z';
const center = 'M0-0.3C0-0.3,464,0,1139,0s1139-0.3,1139-0.3V683H0V-0.3z';

export const GraphicServices = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const codeContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Headline Split Animation
    if (headlineRef.current) {
      const split = new SplitType(headlineRef.current, { types: 'chars' });
      gsap.from(split.chars, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.03,
        scrollTrigger: {
          trigger: headlineRef.current,
          start: 'top 80%',
        }
      });
    }

    // Bouncy Path Animation
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top bottom',
      onEnter: (self) => {
        const velocity = Math.abs(self.getVelocity());
        const variation = velocity / 10000;
        gsap.fromTo(pathRef.current, 
          { attr: { d: down } },
          {
            duration: 2, 
            attr: { d: center }, 
            ease: `elastic.out(${1 + variation}, ${1 - variation})`, 
            overwrite: 'auto'
          }
        );
      }
    });

    // Cards Stagger Animation
    gsap.fromTo(cardsRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
        }
      }
    );

    // Floating Snippets Animation
    if (codeContainerRef.current) {
      const snippets = Array.from(codeContainerRef.current.children) as HTMLElement[];
      snippets.forEach((snippet) => {
        gsap.to(snippet, {
          x: 'random(-150, 150)',
          y: 'random(-150, 150)',
          rotation: 'random(-20, 20)',
          duration: 'random(15, 25)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: Math.random() * 5
        });
      });
    }

    return () => {
      trigger.kill();
    };
  }, []);

  const handleCardHover = (index: number, entered: boolean) => {
    gsap.to(cardsRef.current[index], {
      scale: entered ? 1.05 : 1,
      zIndex: entered ? 10 : 1,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  return (
    <section id="graphic-services" ref={sectionRef} className="relative py-32 px-6 overflow-hidden flex flex-col items-center bg-[#050505] min-h-screen border-t border-white/5">
      
      {/* Background SVG Animation (Red Gradient) */}
      <div className="absolute inset-0 w-full h-full z-0 opacity-20 pointer-events-none">
        <svg preserveAspectRatio="none" className="w-full h-full block overflow-visible" viewBox="0 0 2278 683">
          <defs>
            <linearGradient id="grad-graphic" x1="0" y1="0" x2="2278" y2="683" gradientUnits="userSpaceOnUse">
              <stop offset="0.2" stopColor="#ff1a1a" />
              <stop offset="0.8" stopColor="#4d0000" />
            </linearGradient>
          </defs>
          <path ref={pathRef} fill="url(#grad-graphic)" d={down} />
        </svg>
      </div>

      {/* Floating Design Snippets Background (Red) */}
      <div ref={codeContainerRef} className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30 invisible md:visible">
        {expandedSnippets.map((snippet, i) => (
          <div 
            key={i} 
            className="absolute text-red-500 font-mono text-[10px] whitespace-nowrap opacity-40 uppercase tracking-widest"
            style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%` 
            }}
          >
            {snippet}
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        {/* Title Section */}
        <div className="mb-20 text-center">
          <h3 
            ref={headlineRef}
            className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white uppercase leading-none drop-shadow-xl mb-6"
          >
            GRAFİK <br className="hidden md:block" /> TASARIM
          </h3>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
            Markanızın hikayesini görsel bir şölene dönüştürüyor, her pikselde estetik ve mesajı buluşturuyoruz.
          </p>
        </div>

        {/* Services Grid (3 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {graphicServices.map((service, i) => {
            const Icon = service.icon;
            const isLogo = service.title === 'Logo Tasarımı';
            const isCard = service.title === 'Kartvizit Tasarımı';
            const isBrochure = service.title === 'Broşür Tasarımı';

            const cardContent = (
              <div
                ref={el => (cardsRef.current[i] = el)}
                onMouseEnter={() => handleCardHover(i, true)}
                onMouseLeave={() => handleCardHover(i, false)}
                className="glass group relative p-12 rounded-[40px] h-full transition-all duration-500 border border-white/5 hover:border-red-500/50 cursor-pointer overflow-hidden shadow-2xl"
              >
                {/* Red Glow Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-red-500/20 transition-all duration-500" />
                
                {/* Icon Wrapper */}
                <div className="w-16 h-16 bg-white/5 rounded-[20px] flex items-center justify-center mb-12 group-hover:bg-red-500 group-hover:text-black transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <Icon size={32} className="text-red-500 group-hover:text-black" />
                </div>
                
                <h4 className="text-3xl font-bold mb-6 tracking-tight group-hover:text-red-500 transition-colors uppercase leading-tight">{service.title}</h4>
                <p className="text-white/40 leading-relaxed font-light text-lg group-hover:text-white/70 transition-colors">
                  {service.description}
                </p>
              </div>
            );

            if (isLogo) {
              return (
                <Link key={i} to="/logo-design" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            if (isCard) {
              return (
                <Link key={i} to="/business-card" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            if (isBrochure) {
              return (
                <Link key={i} to="/brochure-design" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            return (
              <div key={i} className="h-full">
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
