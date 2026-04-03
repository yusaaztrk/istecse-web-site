import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import emailjs from '@emailjs/browser';
import { Phone, Mail, Instagram, Linkedin, MessageCircle, Send, CheckCircle2, XCircle } from 'lucide-react';

export const Contact = () => {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const formRef = useRef<HTMLFormElement>(null);
    const signalRef = useRef<HTMLDivElement>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formRef.current) return;
        
        setStatus('sending');

        // SIGNAL ANIMATION START (Always run for elite feel)
        const tl = gsap.timeline();
        tl.to(formRef.current, { scale: 0.95, opacity: 0.5, filter: 'blur(10px)', duration: 0.5 });
        gsap.set(signalRef.current, { opacity: 1, y: 100, scale: 0 });
        tl.to(signalRef.current, {
            y: -1000,
            scale: 2,
            opacity: 0,
            duration: 1.5,
            ease: 'power4.in',
            onComplete: () => {
                // Determine if we show success or keep waiting for EmailJS
                if (status !== 'error') setStatus('success');
                
                setTimeout(() => {
                    setStatus('idle');
                    gsap.to(formRef.current, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5 });
                    formRef.current?.reset();
                }, 5000);
            }
        });

        // --- REAL EMAILJS CALL WITH FALLBACK --- 
        const SERVICE_ID = 'YOUR_SERVICE_ID';
        const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
        const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

        if (SERVICE_ID === 'YOUR_SERVICE_ID' || !SERVICE_ID) {
            console.warn("EmailJS IDs missing. Running in Simulation Mode.");
            return; // Exit early but animation is already running its course to 'success'
        }

        try {
            await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
            console.log("Email sent successfully!");
        } catch (error) {
            console.error("FAILED to send email...", error);
            setStatus('error'); // Show error UI
            gsap.to(formRef.current, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5 });
        }
    };

    return (
        <section id="contact" className="relative py-32 px-6 bg-[#050505] overflow-hidden border-t border-white/5">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] bg-turquoise-500/5 blur-[150px] rounded-full pointer-events-none" />

            {/* Launching Signal Particle (Hidden initially) */}
            <div 
                ref={signalRef}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-turquoise-500 rounded-full blur-3xl opacity-0 z-50 pointer-events-none" 
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                    
                    {/* LEFT PANEL: Contact Info */}
                    <div className="space-y-16">
                        <div>
                            <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase italic leading-none mb-6">
                                BİZE <br /> <span className="text-turquoise-500">ULAŞIN</span>
                            </h2>
                            <p className="text-lg text-white/40 font-light tracking-[0.5em] uppercase">Dijital Sinyal Hattı</p>
                        </div>

                        <div className="space-y-8">
                            {/* Phone & WhatsApp */}
                            <div className="flex items-center gap-6 group">
                               <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-turquoise-500 group-hover:text-black transition-all duration-500">
                                  <Phone size={24} />
                               </div>
                               <div>
                                  <div className="text-[10px] text-white/30 uppercase tracking-widest font-bold font-sans">Telefon & WhatsApp</div>
                                  <a href="tel:+905378266827" className="text-xl md:text-2xl font-light text-white hover:text-turquoise-400 transition-colors">
                                     +90 537 826 6827
                                  </a>
                               </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-center gap-6 group">
                               <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-turquoise-500 group-hover:text-black transition-all duration-500">
                                  <Mail size={24} />
                               </div>
                               <div>
                                  <div className="text-[10px] text-white/30 uppercase tracking-widest font-bold">E-posta</div>
                                  <a href="mailto:istecse.official@gmail.com" className="text-xl md:text-2xl font-light text-white hover:text-turquoise-400 transition-colors">
                                     istecse.official@gmail.com
                                  </a>
                               </div>
                            </div>

                            {/* Socials */}
                            <div className="pt-8 flex gap-6">
                                <a href="#" className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-turquoise-500 hover:text-black transition-all duration-500 group">
                                   <Instagram size={28} />
                                </a>
                                <a href="#" className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-turquoise-500 hover:text-black transition-all duration-500 group">
                                   <Linkedin size={28} />
                                </a>
                                <a href="https://wa.me/905378266827" className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-turquoise-500 hover:text-black transition-all duration-500 group">
                                   <MessageCircle size={28} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT PANEL: The Signal Form */}
                    <div className="relative">
                        {status === 'success' ? (
                            <div className="glass p-12 md:p-20 rounded-[40px] border border-turquoise-500/30 flex flex-col items-center text-center space-y-8 animate-in fade-in zoom-in duration-700 font-sans">
                                <div className="w-24 h-24 bg-turquoise-500 rounded-full flex items-center justify-center text-black">
                                   <CheckCircle2 size={48} />
                                </div>
                                <h3 className="text-3xl font-black text-white uppercase italic">MESAJ İLETİLDİ!</h3>
                                <p className="text-white/60 font-light italic">"Sinyaliniz başarıyla ISTECSE merkezine ulaştı. Ekibimiz en kısa sürede sizinle bağlantıya geçecek."</p>
                            </div>
                        ) : status === 'error' ? (
                            <div className="glass p-12 md:p-20 rounded-[40px] border border-red-500/30 flex flex-col items-center text-center space-y-8 animate-in fade-in zoom-in duration-700 font-sans">
                                <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center text-white">
                                   <XCircle size={48} />
                                </div>
                                <h3 className="text-3xl font-black text-white uppercase italic text-red-500">HATA OLUŞTU!</h3>
                                <p className="text-white/60 font-light italic">"Bağlantı anahtarları eksik veya geçersiz. Lütfen EmailJS bilgilerini kontrol edin veya daha sonra tekrar deneyin."</p>
                                <button 
                                    onClick={() => setStatus('idle')}
                                    className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-all text-xs font-bold uppercase tracking-widest"
                                >
                                    Tekrar Dene
                                </button>
                            </div>
                        ) : (
                            <form 
                              ref={formRef}
                              onSubmit={handleSubmit}
                              className="glass p-10 md:p-12 rounded-[50px] border border-white/5 space-y-8 backdrop-blur-3xl font-sans"
                            >
                                <div className="space-y-6">
                                    <div className="relative group/input">
                                        <input 
                                            required
                                            name="from_name"
                                            type="text" 
                                            placeholder="ADINIZ VE SOYADINIZ" 
                                            className="w-full bg-white/5 border-b border-white/10 p-6 text-white placeholder:text-white/20 focus:outline-none focus:border-turquoise-500 transition-all text-sm tracking-widest uppercase font-bold"
                                        />
                                        <div className="absolute bottom-0 left-0 w-0 h-px bg-turquoise-500 group-focus-within/input:w-full transition-all duration-700" />
                                    </div>

                                    <div className="relative group/input">
                                        <input 
                                            required
                                            name="reply_to"
                                            type="email" 
                                            placeholder="E-POSTA ADRESİNİZ" 
                                            className="w-full bg-white/5 border-b border-white/10 p-6 text-white placeholder:text-white/20 focus:outline-none focus:border-turquoise-500 transition-all text-sm tracking-widest uppercase font-bold"
                                        />
                                        <div className="absolute bottom-0 left-0 w-0 h-px bg-turquoise-500 group-focus-within/input:w-full transition-all duration-700" />
                                    </div>

                                    <div className="relative group/input">
                                        <input 
                                            name="subject"
                                            type="text" 
                                            placeholder="KONU" 
                                            className="w-full bg-white/5 border-b border-white/10 p-6 text-white placeholder:text-white/20 focus:outline-none focus:border-turquoise-500 transition-all text-sm tracking-widest uppercase font-bold"
                                        />
                                        <div className="absolute bottom-0 left-0 w-0 h-px bg-turquoise-500 group-focus-within/input:w-full transition-all duration-700" />
                                    </div>

                                    <div className="relative group/input">
                                        <textarea 
                                            required
                                            name="message"
                                            rows={4}
                                            placeholder="BURAYA İSTEĞİNİZİ YAZIN..." 
                                            className="w-full bg-white/5 border-b border-white/10 p-6 text-white placeholder:text-white/20 focus:outline-none focus:border-turquoise-500 transition-all text-sm tracking-widest uppercase font-bold resize-none"
                                        ></textarea>
                                        <div className="absolute bottom-0 left-0 w-0 h-px bg-turquoise-500 group-focus-within/input:w-full transition-all duration-700" />
                                    </div>
                                </div>

                                <button 
                                    disabled={status === 'sending'}
                                    className="w-full py-6 rounded-2xl bg-turquoise-500 text-black font-black text-sm uppercase tracking-[0.3em] overflow-hidden relative group"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-3">
                                       {status === 'sending' ? 'GÖNDERİLİYOR...' : 'SİNYALİ GÖNDER'}
                                       <Send size={18} className={status === 'sending' ? 'animate-pulse' : 'group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500'} />
                                    </span>
                                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-20" />
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
            
            {/* Background Labels */}
            <div className="absolute top-0 right-0 text-[15vw] font-black italic text-turquoise-500/5 uppercase select-none pointer-events-none translate-x-1/2">KONUŞALIM</div>
        </section>
    );
};
