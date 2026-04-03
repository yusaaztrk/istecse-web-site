import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const techs = [
  { name: 'React', img: 'react.png' },
  { name: 'HTML5', img: 'html5-01_icon-icons.com_50875.png' },
  { name: 'CSS3', img: 'css3-01_icon-icons.com_50918.png' },
  { name: 'JavaScript', img: 'javascript_icon_130900.png' },
  { name: 'Python', img: 'python.png' },
  { name: 'Java', img: '1java.png' },
  { name: 'Kotlin', img: 'file_type_kotlin_icon_130487.png' },
  { name: 'Android', img: 'android_studio_alt_macos_bigsur_icon_190395.png' },
  { name: 'PostgreSQL', img: 'postgresql_plain_wordmark_logo_icon_146390.png' },
  { name: 'MySQL', img: 'mysql.png' },
  { name: 'MongoDB', img: 'mango.png' },
  { name: 'Docker', img: 'docker_icon_146192.png' },
  { name: 'AWS', img: 'aws.png' },
  { name: '.NET', img: 'dotnet_logo_icon_169231.png' },
  { name: 'Figma', img: 'figma.png' },
  { name: 'Photoshop', img: 'photoshop.png' },
  { name: 'Illustrator', img: 'illustrator (1).png' },
  { name: 'After Effects', img: 'afterEffect.png' },
  { name: 'Tailwind', img: 'tailwindcss_logo_icon_170649.png' },
  { name: 'React Native', img: 'programming_tecnology_react_native_logo_icon_228457.png' },
  { name: 'XAMPP', img: 'xampp_94513.png' },
  { name: 'Canva', img: 'canva.png' }
];

// Double the array for seamless loops
const row1 = [...techs.slice(0, 11), ...techs.slice(0, 11), ...techs.slice(0, 11)];
const row2 = [...techs.slice(11), ...techs.slice(11), ...techs.slice(11)];

export const TechStack = () => {
    const row1Ref = useRef<HTMLDivElement>(null);
    const row2Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Row 1: Right to Left
        gsap.to(row1Ref.current, {
            x: '-33.33%',
            duration: 30,
            ease: 'none',
            repeat: -1
        });

        // Row 2: Left to Right
        gsap.fromTo(row2Ref.current,
            { x: '-33.33%' },
            {
                x: '0%',
                duration: 35,
                ease: 'none',
                repeat: -1
            }
        );
    }, []);

    return (
        <section id="tech-stack" className="relative py-24 px-6 bg-black overflow-hidden border-t border-white/5">
            
            {/* Ambient Pulse Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-turquoise-500/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto mb-16 text-center">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white uppercase italic leading-none mb-4 opacity-70">
                    TEKNOLOJİ <span className="text-turquoise-500 italic">EKOSİSTEMİMİZ</span>
                </h2>
                <div className="flex items-center justify-center gap-4">
                  <div className="h-px w-12 bg-white/10" />
                  <p className="text-white/30 text-xs font-light tracking-[0.3em] uppercase">Projelerinizi Güçlendiren Altyapılar</p>
                  <div className="h-px w-12 bg-white/10" />
                </div>
            </div>

            {/* Row 1 - Direct flow */}
            <div className="relative overflow-hidden w-full whitespace-nowrap mb-8 md:mb-12">
               <div ref={row1Ref} className="inline-block whitespace-nowrap">
                   {row1.map((tech, i) => (
                       <div 
                         key={i} 
                         className="inline-block px-4 md:px-8 group"
                       >
                          <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 hover:border-turquoise-500/30 transition-all duration-500 flex flex-col items-center justify-center gap-4 w-32 h-32 md:w-36 md:h-36 backdrop-blur-2xl">
                              <img 
                                src={`/src/images/technoimages/${tech.img}`} 
                                alt={tech.name} 
                                className="h-8 md:h-12 w-auto grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 object-contain"
                              />
                              <span className="text-[8px] md:text-[10px] font-bold text-white/20 uppercase tracking-widest group-hover:text-turquoise-400 transition-colors">{tech.name}</span>
                          </div>
                       </div>
                   ))}
               </div>
            </div>

            {/* Row 2 - Inverse flow */}
            <div className="relative overflow-hidden w-full whitespace-nowrap">
               <div ref={row2Ref} className="inline-block whitespace-nowrap">
                   {row2.map((tech, i) => (
                       <div 
                         key={i} 
                         className="inline-block px-4 md:px-8 group"
                       >
                          <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 hover:border-turquoise-500/30 transition-all duration-500 flex flex-col items-center justify-center gap-4 w-32 h-32 md:w-36 md:h-36 backdrop-blur-2xl">
                              <img 
                                src={`/src/images/technoimages/${tech.img}`} 
                                alt={tech.name} 
                                className="h-8 md:h-12 w-auto grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 object-contain"
                              />
                              <span className="text-[8px] md:text-[10px] font-bold text-white/20 uppercase tracking-widest group-hover:text-turquoise-400 transition-colors">{tech.name}</span>
                          </div>
                       </div>
                   ))}
               </div>
            </div>

            {/* Subtle Gradient Overlays for smooth edges */}
            <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
        </section>
    );
};
