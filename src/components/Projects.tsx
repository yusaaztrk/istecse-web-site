import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { title: 'Neon Pulse', category: 'Web App', img: 'https://picsum.photos/seed/neon/800/600' },
  { title: 'Ether Flow', category: 'Mobile UI', img: 'https://picsum.photos/seed/ether/800/600' },
  { title: 'Cyber Mesh', category: 'Branding', img: 'https://picsum.photos/seed/cyber/800/600' },
  { title: 'Void Core', category: 'Dashboard', img: 'https://picsum.photos/seed/void/800/600' },
  { title: 'Prism View', category: 'E-commerce', img: 'https://picsum.photos/seed/prism/800/600' },
  { title: 'Aura Link', category: 'Social Platform', img: 'https://picsum.photos/seed/aura/800/600' },
];

export const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      gridRef.current?.children || [],
      { scale: 0.9, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-sm uppercase tracking-[0.3em] text-turquoise-500 font-bold mb-4">Showcase</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">Selected Works</h3>
        </div>
        <button className="text-sm uppercase tracking-widest text-turquoise-500 font-bold border-b-2 border-turquoise-500 pb-1 hover:text-white hover:border-white transition-all">
          View All Projects
        </button>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <div key={i} className="group relative aspect-[4/3] rounded-3xl overflow-hidden glass cursor-pointer">
            <img 
              src={project.img} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <div className="text-xs uppercase tracking-widest text-turquoise-400 mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                {project.category}
              </div>
              <h4 className="text-2xl font-bold tracking-tight translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                {project.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
