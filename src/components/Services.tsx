import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import SplitType from 'split-type';
import { Layout, Server, Globe, Link as LinkIcon, Zap, ShoppingBag } from 'lucide-react';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Frontend Development',
    description: 'Etkileyici ve modern kullanıcı deneyimleri için yüksek performanslı arayüzler.',
    icon: Layout,
  },
  {
    title: 'Backend Development',
    description: 'Güçlü, güvenli ve ölçeklenebilir sunucu tarafı mimarileri ve veritabanı yönetimi.',
    icon: Server,
  },
  {
    title: 'Full Stack Solutions',
    description: 'Uçtan uca eksiksiz web uygulamaları ve mimari tasarımlar.',
    icon: Globe,
  },
  {
    title: 'API Integration',
    description: 'Farklı servisler arası kesintisiz veri iletişimi ve entegrasyon çözümleri.',
    icon: LinkIcon,
  },
  {
    title: 'Performance Optimization',
    description: 'Işık hızında çalışan web siteleri için gelişmiş optimizasyon teknikleri.',
    icon: Zap,
  },
  {
    title: 'Kurumsal E-ticaret Siteleri',
    description: 'Yüksek performanslı, güvenli ve ölçeklenebilir e-ticaret altyapılarıyla markanızı küresel pazara taşıyoruz.',
    icon: ShoppingBag,
  }
];

const codeSnippets = [
  'const animate = () => {}',
  'interface User { id: number }',
  'await api.getData()',
  'export default Component',
  'import { gsap } from "gsap"',
  'const [state, setState] = useState()',
  'git commit -m "feat: design"',
  'docker-compose up -d',
  'npm run build',
  'console.log("Success")',
  'req.body.params',
  'const { data } = useSWR()',
  '<div>{children}</div>',
  'npm install lucide-react',
  'const db = connect()',
  'git push origin main',
  'localStorage.getItem()',
  'document.querySelector()',
  'const res = await fetch()',
  'return ( <div /> )',
  'useEffect(() => {}, [])',
  'gsap.timeline()',
  'ScrollTrigger.create()',
  'const response = await axios.get()',
  'const theme = useTheme()',
  'process.env.API_KEY',
  'import React from "react"',
  'module.exports = {}',
  'const app = express()',
  'app.listen(3000)',
  'const model = tf.sequential()',
  'const shader = buildShader()',
  'canvas.getContext("2d")',
  'const particles = []',
  'Math.random() * 100',
  'ctx.beginPath()',
  'ctx.fill()',
  'requestAnimationFrame()',
  'window.innerHeight',
  'document.body.style',
  'const timeout = 1000'
];

const expandedSnippets = [...codeSnippets, ...codeSnippets];

const down = 'M0-0.3C0-0.3,464,156,1139,156S2278-0.3,2278-0.3V683H0V-0.3z';
const center = 'M0-0.3C0-0.3,464,0,1139,0s1139-0.3,1139-0.3V683H0V-0.3z';

export const Services = () => {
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
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
        }
      }
    );

    // Floating Code Animation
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

    // Parallax Effect on Mouse Move
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 50;
      const yPos = (clientY / window.innerHeight - 0.5) * 50;

      gsap.to(codeContainerRef.current, {
        x: xPos,
        y: yPos,
        duration: 2,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      trigger.kill();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleCardHover = (index: number, entered: boolean) => {
    gsap.to(cardsRef.current[index], {
      scale: entered ? 1.05 : 1,
      rotateX: entered ? -3 : 0,
      rotateY: entered ? 3 : 0,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  return (
    <section id="services" ref={sectionRef} className="relative py-32 px-6 overflow-hidden flex flex-col items-center bg-[#050505] min-h-screen">
      {/* Background SVG Animation */}
      <div className="absolute inset-0 w-full h-full z-0 opacity-30 pointer-events-none">
        <svg preserveAspectRatio="none" className="w-full h-full block overflow-visible" viewBox="0 0 2278 683">
          <defs>
            <linearGradient id="grad-1" x1="0" y1="0" x2="2278" y2="683" gradientUnits="userSpaceOnUse">
              <stop offset="0.2" stopColor="#00dbc6" />
              <stop offset="0.8" stopColor="#007065" />
            </linearGradient>
          </defs>
          <path ref={pathRef} fill="url(#grad-1)" d={down} />
        </svg>
      </div>

      {/* Floating Code Snippets Background */}
      <div ref={codeContainerRef} className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30 invisible md:visible">
        {expandedSnippets.map((snippet, i) => (
          <div 
            key={i} 
            className="absolute text-turquoise-500 font-mono text-[10px] whitespace-nowrap opacity-40"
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
            WEB GELİŞTİRME <br className="hidden md:block" /> HİZMETLERİMİZ
          </h3>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
            Dijital dönüşümünüzü hızlandıran, en son teknolojilerle geliştirilmiş, kullanıcı odaklı ve performansa dayalı web çözümleri sunuyoruz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isFrontend = service.title === 'Frontend Development';
            const isBackend = service.title === 'Backend Development';
            const isFullStack = service.title === 'Full Stack Solutions';

            const cardContent = (
              <div
                ref={el => (cardsRef.current[i] = el)}
                onMouseEnter={() => handleCardHover(i, true)}
                onMouseLeave={() => handleCardHover(i, false)}
                className="glass group relative p-10 rounded-3xl h-full transition-all duration-500 hover:glow-turquoise border border-white/5 hover:border-turquoise-500/50 cursor-pointer"
              >
                {/* Glow Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-turquoise-500/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-turquoise-500/20 transition-all duration-500" />
                
                {/* Icon Wrapper */}
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-turquoise-500 group-hover:text-black transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <Icon size={28} className={cn("transition-colors", isBackend ? "text-[#00ff41] group-hover:text-black" : "text-turquoise-400 group-hover:text-black")} />
                </div>
                
                <h4 className={cn("text-2xl font-bold mb-4 tracking-tight transition-colors uppercase", isBackend ? "group-hover:text-[#00ff41]" : "group-hover:text-turquoise-400")}>{service.title}</h4>
                <p className="text-white/40 leading-relaxed font-light group-hover:text-white/70 transition-colors">
                  {service.description}
                </p>
              </div>
            );

            if (isFrontend) {
              return (
                <Link key={i} to="/frontend" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            if (isBackend) {
              return (
                <Link key={i} to="/backend" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }
            
            if (isFullStack) {
              return (
                <Link key={i} to="/fullstack" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            const isAPI = service.title === 'API Integration';
            if (isAPI) {
              return (
                <Link key={i} to="/api" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            const isOpt = service.title === 'Performance Optimization';
            const isEcommerce = service.title === 'Kurumsal E-ticaret Siteleri';

            if (isOpt) {
              return (
                <Link key={i} to="/optimization" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            if (isEcommerce) {
              return (
                <Link key={i} to="/ecommerce" className="no-underline block h-full">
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
