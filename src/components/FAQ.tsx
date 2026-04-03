import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ChevronDown, Code, Smartphone, Palette, Globe, Layers, MessageCircle } from 'lucide-react';

const faqData = [
  {
    question: "Web geliştirme için hangi teknolojileri kullanıyorsunuz?",
    answer: "Güvenli, ölçeklenebilir ve yüksek performanslı web uygulamaları sunmak için Javascript, Nodejs, MongoDB, React, HTML, CSS, .Net gibi modern ve güçlü teknolojilere odaklanıyoruz.",
    icon: Code,
    color: "from-turquoise-500/20 to-blue-500/20"
  },
  {
    question: "Mobil uygulama geliştirme süreciniz nasıl işliyor?",
    answer: "Kullanıcı dostu ve yüksek performanslı mobil uygulamalar geliştirmek için iOS (Swift) ve Android (Kotlin) platformlarında en son teknolojileri kullanıyoruz. Ayrıca hibrit çözümler için React Native ile projeleri hızlıca hayata geçiriyoruz.",
    icon: Smartphone,
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    question: "Grafik tasarımda hangi araçları kullanıyorsunuz?",
    answer: "Markanızı en iyi şekilde yansıtmak için Photoshop, Illustrator, After Effects ve 3D dünyasının devlerinden Blender gibi profesyonel araçları kullanarak görsel dünyanızı inşa ediyoruz.",
    icon: Palette,
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    question: "Web sitenizi nasıl özelleştirebilirsiniz?",
    answer: "İşletmenizin ihtiyaçlarına tam uyan web çözümleri sunuyoruz. İster devasa bir E-ticaret platformu, ister prestijli bir Kurumsal site; vizyonunuzu koda döküyoruz.",
    icon: Globe,
    color: "from-orange-500/20 to-yellow-500/20"
  },
  {
    question: "Mobil uygulamalarınız hangi platformlarda çalışır?",
    answer: "Geliştirdiğimiz uygulamalar hem iOS hem de Android cihazlarda tam uyumlu ve yüksek performansla çalışır. Bu sayede pazarın %100'üne tek bir çatı altından erişebilirsiniz.",
    icon: Layers,
    color: "from-blue-500/20 to-indigo-500/20"
  },
  {
    question: "Grafik tasarım hizmetlerinizden nasıl yararlanabilirim?",
    answer: "Görsel kimliğinizi güçlendirmek için Logolar, Broşürler ve Sosyal Medya grafiklerinden 3B renderlara kadar her alanda yanınızdayız. Bizimle iletişime geçin, yarını tasarlayalım.",
    icon: MessageCircle,
    color: "from-red-500/20 to-orange-500/20"
  }
];

export const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const faqRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.fromTo(".faq-item", 
            { y: 50, opacity: 0 },
            { 
               y: 0, 
               opacity: 1, 
               stagger: 0.1, 
               duration: 1, 
               ease: "power4.out",
               scrollTrigger: {
                    trigger: faqRef.current,
                    start: "top 80%",
               }
            }
        );
    }, []);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" ref={faqRef} className="relative py-32 px-6 bg-[#050505] overflow-hidden border-t border-white/5">
            {/* Background Atmosphere */}
            <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-turquoise-500/5 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-purple-500/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-24">
                   <h2 className="text-4xl md:text-8xl font-black tracking-tighter text-white uppercase italic leading-none mb-6">
                      SIKÇA <br /> <span className="text-turquoise-500">SORULANLAR</span>
                   </h2>
                   <p className="text-lg text-white/30 font-light tracking-[0.5em] uppercase">Akılcı Sorular, Elit Çözümler</p>
                </div>

                {/* FAQ List */}
                <div className="space-y-6">
                    {faqData.map((item, i) => {
                        const Icon = item.icon;
                        const isOpen = activeIndex === i;

                        return (
                            <div 
                                key={i} 
                                className={`faq-item group cursor-pointer transition-all duration-500 ${isOpen ? 'mb-12' : 'mb-0'}`}
                                onClick={() => toggleAccordion(i)}
                            >
                                <div className={`glass relative p-8 md:p-10 rounded-[40px] border border-white/5 overflow-hidden transition-all duration-500 ${isOpen ? 'border-turquoise-500/30' : 'hover:border-white/20'}`}>
                                    {/* Reveal Layer Background */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 transition-opacity duration-1000 ${isOpen ? 'opacity-100' : ''}`} />
                                    
                                    {/* Question Header */}
                                    <div className="relative z-10 flex items-center justify-between gap-6">
                                        <div className="flex items-center gap-6">
                                            <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-white/5 flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-turquoise-500/20 rotate-12 scale-110' : 'group-hover:bg-white/10'}`}>
                                                <Icon size={28} className={`transition-colors duration-500 ${isOpen ? 'text-turquoise-400' : 'text-white/40'}`} />
                                            </div>
                                            <h3 className={`text-xl md:text-2xl font-bold tracking-tight transition-all duration-500 ${isOpen ? 'text-white translate-x-2' : 'text-white/60'}`}>
                                                {item.question}
                                            </h3>
                                        </div>
                                        <div className={`transition-transform duration-700 ${isOpen ? 'rotate-180 text-turquoise-400 scale-125' : 'text-white/20'}`}>
                                            <ChevronDown size={32} />
                                        </div>
                                    </div>

                                    {/* Answer Cinematic Reveal */}
                                    <div 
                                        className={`overflow-hidden transition-all duration-700 ease-in-out ${isOpen ? 'max-h-[500px] mt-10 opacity-100' : 'max-h-0 opacity-0'}`}
                                    >
                                        <div className="relative z-10 pl-[70px] md:pl-[88px] border-l border-white/10 py-2">
                                           <p className="text-lg md:text-xl text-white/50 font-light leading-relaxed italic pr-6 select-none">
                                              "{item.answer}"
                                           </p>
                                           <div className="mt-8 flex gap-4">
                                              <div className="h-px w-24 bg-gradient-to-r from-turquoise-500 to-transparent" />
                                              <div className="text-[10px] text-turquoise-500 uppercase tracking-widest font-black">Uzman Görüşü</div>
                                           </div>
                                        </div>
                                    </div>

                                    {/* Decorative Internal Glow */}
                                    {isOpen && (
                                       <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -mr-16 -mt-16 animate-pulse" />
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Micro Details */}
            <div className="absolute top-1/2 left-0 text-[10vw] font-black italic text-white/5 uppercase select-none -translate-x-1/2 rotate-90">REHBER</div>
            <div className="absolute bottom-1/2 right-0 text-[10vw] font-black italic text-turquoise-500/5 uppercase select-none translate-x-1/2 -rotate-90">BILGI</div>

        </section>
    );
};
