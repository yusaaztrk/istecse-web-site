import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Smartphone, Tablet, Zap, Layout, AppWindow } from 'lucide-react';
import { Link } from 'react-router-dom';
import SplitType from 'split-type';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const mobileServices = [
  {
    title: 'iOS App Development',
    description: 'Swift ve SwiftUI ile iPhone ve iPad için native, performanslı ve zarif uygulamalar.',
    icon: Smartphone,
  },
  {
    title: 'Android App Development',
    description: 'Kotlin ve Jetpack Compose ile geniş kitlelere hitap eden, güçlü ve esnek Android çözümleri.',
    icon: AppWindow,
  },
  {
    title: 'Cross-Platform Solutions',
    description: 'Flutter ve React Native ile tek bir kod tabanından hem iOS hem Android için hızlı ve verimli yayılım.',
    icon: Zap,
  },
  {
    title: 'UI/UX Mobile Design',
    description: 'Mobil cihazlara özel, parmak dostu ve kullanıcı odaklı modern arayüz tasarımları.',
    icon: Layout,
  },
  {
    title: 'App Store & Play Store Deployment',
    description: 'Apple ve Google mağaza süreçlerinin profesyonel yönetimi ve küresel yayınlama stratejileri.',
    icon: Tablet,
  }
];

const mobileCodeSnippets = [
  'import SwiftUI',
  'interface View { body: some View }',
  'func applicationDidLaunch()',
  'class MainActivity : AppCompatActivity()',
  'import { View, Text } from "react-native"',
  'void main() => runApp(MyApp())',
  'val viewModel by viewModels()',
  'Column { Text("Hello Mobile") }',
  'struct ContentView: View',
  '@Composable func Header()',
  'Navigator.push(context)',
  'platform.isIOS',
  'AndroidEntryPoint',
  'HStack(spacing: 20)',
  'Padding(EdgeInsets.all(16))',
  'Box(modifier: Modifier.fillMaxSize())',
  'async Task<Data> FetchData()',
  'NotificationCenter.default.post()',
  'Intent(context, target)',
  'build(BuildContext context)',
  'ThemeData.dark()',
  'SafeAreaView',
  'ScrollView',
  'TouchableHighlight',
  'FlatList',
  'NavigationContainer',
  'StyleSheet.create()',
  'const [appState, setAppState] = useState()',
  'FirebaseMessaging.instance.getToken()',
  'Keychain.setGenericPassword()',
  'CoreData.saveContext()'
];

const expandedSnippets = [...mobileCodeSnippets, ...mobileCodeSnippets];

const down = 'M0-0.3C0-0.3,464,156,1139,156S2278-0.3,2278-0.3V683H0V-0.3z';
const center = 'M0-0.3C0-0.3,464,0,1139,0s1139-0.3,1139-0.3V683H0V-0.3z';

export const MobileServices = () => {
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
    <section id="mobile-services" ref={sectionRef} className="relative py-32 px-6 overflow-hidden flex flex-col items-center bg-[#050505] min-h-screen border-t border-white/5">
      {/* Background SVG Animation (Green Gradient) */}
      <div className="absolute inset-0 w-full h-full z-0 opacity-30 pointer-events-none">
        <svg preserveAspectRatio="none" className="w-full h-full block overflow-visible" viewBox="0 0 2278 683">
          <defs>
            <linearGradient id="grad-mobile" x1="0" y1="0" x2="2278" y2="683" gradientUnits="userSpaceOnUse">
              <stop offset="0.2" stopColor="#00ff41" />
              <stop offset="0.8" stopColor="#005d1d" />
            </linearGradient>
          </defs>
          <path ref={pathRef} fill="url(#grad-mobile)" d={down} />
        </svg>
      </div>

      {/* Floating Code Snippets Background (Green) */}
      <div ref={codeContainerRef} className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30 invisible md:visible">
        {expandedSnippets.map((snippet, i) => (
          <div 
            key={i} 
            className="absolute text-[#00ff41] font-mono text-[10px] whitespace-nowrap opacity-40"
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
            MOBİL UYGULAMA <br className="hidden md:block" /> GELİŞTİRME
          </h3>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
            iPhone ve Android platformları için yenilikçi, şık ve yüksek performanslı mobil deneyimler tasarlıyor ve kodluyoruz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
          {mobileServices.map((service, i) => {
            const Icon = service.icon;
            const isIOS = service.title === 'iOS App Development';
            const isAndroid = service.title === 'Android App Development';
            const isCross = service.title === 'Cross-Platform Solutions';
            const isUI = service.title === 'UI/UX Mobile Design';
            const isDeploy = service.title === 'App Store & Play Store Deployment';

            const cardContent = (
              <div
                ref={el => (cardsRef.current[i] = el)}
                onMouseEnter={() => handleCardHover(i, true)}
                onMouseLeave={() => handleCardHover(i, false)}
                className="glass group relative p-10 rounded-3xl h-full transition-all duration-500 hover:glow-green border border-white/5 hover:border-[#00ff41]/50 cursor-pointer"
              >
                {/* Glow Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00ff41]/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-[#00ff41]/20 transition-all duration-500" />
                
                {/* Icon Wrapper */}
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-[#00ff41] group-hover:text-black transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <Icon size={28} className="text-[#00ff41] group-hover:text-black" />
                </div>
                
                <h4 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-[#00ff41] transition-colors uppercase">{service.title}</h4>
                <p className="text-white/40 leading-relaxed font-light group-hover:text-white/70 transition-colors">
                  {service.description}
                </p>
              </div>
            );

            if (isIOS) {
              return (
                <Link key={i} to="/ios" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            if (isAndroid) {
              return (
                <Link key={i} to="/android" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }
            
            if (isCross) {
              return (
                <Link key={i} to="/cross-platform" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            if (isUI) {
              return (
                <Link key={i} to="/ui-ux" className="no-underline block h-full">
                  {cardContent}
                </Link>
              );
            }

            if (isDeploy) {
              return (
                <Link key={i} to="/deployment" className="no-underline block h-full">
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
