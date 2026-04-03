import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Ali Enes Marik",
    company: "Alfatech Endüstriyel Makine",
    text: "İş süreçlerimiz için yazılım geliştirme ve grafik tasarım hizmeti aldık. İstecse ekibi, ihtiyaçlarımıza uygun çözümleri büyük bir titizlikle üretti. İş verimliliğimiz belirgin şekilde arttı. Kesinlikle tavsiye ederim.",
    image: "/src/images/customerimages/alienesmarik.png",
    color: "from-blue-500/20 to-turquoise-500/20"
  },
  {
    name: "Emre Ergen",
    company: "İnşaat Mühendisi",
    text: "İstecse ekibiyle çalışmak mükemmel bir deneyimdi. Profesyonellikleri, yenilikçi yaklaşımları ve müşteri odaklı hizmetleri sayesinde her adımda güvende hissettik. Beklentilerimizin ötesinde bir hizmet aldık ve sonuçlar gerçekten etkileyiciydi. İstecse'yi herkese tavsiye ederim!",
    image: "/src/images/customerimages/emreergen.png",
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    name: "Mustafa Kiriş",
    company: "Reklam Ajansı",
    text: "İstecse'nin profesyonelliği ve yaratıcılığı sayesinde, grafik tasarım, broşür, kartvizit ve cam giydirme ihtiyaçlarım mükemmel bir şekilde karşılandı. Her gelen işin tasarımını İstecse'ye emanet ettik. Sonuç gerçekten göz alıcı oldu ve tüm müşterilerden çok olumlu geri dönüşler aldık.",
    image: "/src/images/customerimages/mustafakiris.png",
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    name: "Mahmut Öztürk",
    company: "Gayrimenkul Danışmanlık",
    text: "İstecse'nin kartvizit web sitesi hizmetiyle tanışmak harikaydı! Web sitemiz çok hızlı ve şık bir tasarımla hazırlandı. İşletmemizin online varlığı büyük ölçüde arttı ve potansiyel müşterilerimize ulaşabilmemizi sağladı. Teşekkürler İstecse ekibi!",
    image: "/src/images/customerimages/mahmutozturk.png",
    color: "from-orange-500/20 to-yellow-500/20"
  }
];

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    animateCards();
  }, [activeIndex]);

  const animateCards = () => {
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      
      const offset = index - activeIndex;
      const isCenter = offset === 0;
      const isRight = offset === 1 || (activeIndex === testimonials.length - 1 && index === 0);
      const isLeft = offset === -1 || (activeIndex === 0 && index === testimonials.length - 1);
      
      let x = 0;
      let scale = 0.6;
      let opacity = 0;
      let zIndex = 0;
      let rotateY = 0;

      if (isCenter) {
        x = 0;
        scale = 1;
        opacity = 1;
        zIndex = 10;
        rotateY = 0;
      } else if (isRight) {
        x = 300;
        scale = 0.8;
        opacity = 0.4;
        zIndex = 5;
        rotateY = -25;
      } else if (isLeft) {
        x = -300;
        scale = 0.8;
        opacity = 0.4;
        zIndex = 5;
        rotateY = 25;
      }

      gsap.to(card, {
        x,
        scale,
        opacity,
        zIndex,
        rotateY,
        duration: 0.8,
        ease: "power3.out",
        overwrite: true
      });
    });
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative py-32 px-6 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-turquoise-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-8xl font-black tracking-tighter text-white uppercase italic leading-none mb-6">
            SİZDEN <br /> <span className="text-turquoise-500">GELENLER</span>
          </h2>
          <p className="text-lg text-white/30 font-light tracking-[0.5em] uppercase">Başarı Hikayelerimiz</p>
        </div>

        {/* 3D Carousel Stage */}
        <div 
          ref={containerRef}
          className="relative h-[600px] flex items-center justify-center perspective-2000"
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="absolute w-full max-w-[600px] preserve-3d"
            >
              <div className={`glass relative p-10 md:p-16 rounded-[60px] border border-white/10 shadow-2xl backdrop-blur-3xl overflow-hidden`}>
                {/* Background Aura */}
                <div className={`absolute inset-0 bg-gradient-to-br ${t.color} opacity-40`} />
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 blur-3xl rounded-full -mr-24 -mt-24" />
                
                {/* Quote Icon */}
                <div className="absolute top-8 left-8 text-turquoise-500 opacity-20">
                  <Quote size={80} />
                </div>

                <div className="relative z-10 text-center flex flex-col items-center">
                  {/* Customer Image */}
                  <div className="relative mb-8">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-turquoise-500/30 p-2 overflow-hidden bg-white/5">
                      <img 
                        src={t.image} 
                        alt={t.name} 
                        className="w-full h-full object-cover rounded-full filter saturate-[1.2] brightness-110"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-turquoise-500 rounded-full flex items-center justify-center text-black border-4 border-black">
                      <Quote size={18} />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight italic uppercase">{t.name}</h3>
                  <div className="text-turquoise-400 font-bold uppercase tracking-widest text-xs mb-8">{t.company}</div>
                  
                  <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed mb-10 h-32 overflow-y-auto custom-scrollbar italic">
                    "{t.text}"
                  </p>

                  <div className="flex gap-1">
                    {[...Array(5)].map((_, star) => (
                      <span key={star} className="text-yellow-500 text-xl">★</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Navigation Controls */}
          <div className="absolute bottom-0 md:bottom-[-20px] left-1/2 -translate-x-1/2 flex gap-8 z-30">
            <button 
              onClick={prevSlide}
              className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-turquoise-500 hover:text-black transition-all duration-500 hover:scale-110"
            >
              <ChevronLeft size={32} />
            </button>
            <button 
              onClick={nextSlide}
              className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-turquoise-500 hover:text-black transition-all duration-500 hover:scale-110"
            >
              <ChevronRight size={32} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Background Labels */}
      <div className="absolute top-[20%] left-0 text-[12vw] font-black italic text-white/5 uppercase select-none -rotate-12">YORUM</div>
      <div className="absolute bottom-[20%] right-0 text-[12vw] font-black italic text-turquoise-500/5 uppercase select-none rotate-12">GÜVEN</div>
    </section>
  );
};
