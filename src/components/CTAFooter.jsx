import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Cpu, Mail, Phone, MapPin, Sparkles, CheckCircle2, Github, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

export function CTAFooter() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 5000);
    }
  };

  return (
    <footer id="contact" className="relative pt-24 pb-12 overflow-hidden bg-[#030308] border-t border-white/10">
      
      {/* Decorative Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7C5CFC]/15 rounded-full blur-[180px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#00F0FF]/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA & Contact Box */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 lg:p-16 border-white/15 relative overflow-hidden mb-20 shadow-glow-lg">
          {/* Subtle noise grid inside CTA */}
          <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left CTA Text & Contact Details */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-[#00F0FF]/30 bg-[#00F0FF]/10 mb-6">
                <Sparkles className="w-4 h-4 text-[#00F0FF]" />
                <span className="text-xs font-mono font-semibold text-[#00F0FF] uppercase tracking-wider">
                  Loyihani Muhokama Qilish
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-sans leading-tight">
                G'oyangizni birgalikda{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C5CFC] via-[#997BFF] to-[#00F0FF] glow-text">
                  hayotga tatbiq
                </span>{' '}
                etamiz
              </h2>

              <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed">
                Bizga loyihangiz haqida so'zlab bering. Mutaxassislarimiz 24 soat ichida siz bilan bog'lanib, bepul texnik va moliyaviy smetani taqdim etishadi.
              </p>

              {/* Direct Info List */}
              <div className="flex flex-col gap-4 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-[#7C5CFC]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>contact@devpro.uz</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-[#00F0FF]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span>+998 (90) 123-45-67</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-[#FF2A85]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span>Toshkent shahri, IT Park Markazi</span>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-6">
              <div className="glass-card p-6 sm:p-8 rounded-2xl border-white/10 bg-[#08081a]/80 backdrop-blur-xl">
                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center flex flex-col items-center justify-center"
                  >
                    <CheckCircle2 className="w-16 h-16 text-[#00E676] mb-4 animate-bounce" />
                    <h3 className="text-2xl font-bold text-white mb-2">Murojaatingiz Qabul Qilindi!</h3>
                    <p className="text-slate-300 text-sm max-w-sm">
                      DevPro jamoasi tez orada siz ko'rsatgan kontaktlar orqali aloqaga chiqadi. Rahmat!
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2 uppercase">
                        Ismingiz va Familiyangiz *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Masalan: Alisher Navoiy"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#7C5CFC] focus:ring-1 focus:ring-[#7C5CFC] transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2 uppercase">
                        Email Manzilingiz yoki Telegram *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="alisher@company.uz yoki @username"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#7C5CFC] focus:ring-1 focus:ring-[#7C5CFC] transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2 uppercase">
                        Loyiha Tafsilotlari
                      </label>
                      <textarea
                        rows="4"
                        placeholder="Loyiha maqsadi, ko'lam va texnik talablar haqida qisqacha..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#7C5CFC] focus:ring-1 focus:ring-[#7C5CFC] transition-all text-sm resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-[#7C5CFC] to-[#00F0FF] shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 text-base cursor-pointer"
                    >
                      <span>Xabarni Yuborish</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Footer Credits */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#7C5CFC]/20 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-[#00F0FF]" />
            </div>
            <span className="font-bold text-lg text-white font-sans">
              Dev<span className="text-[#00F0FF]">Pro</span> IT Agency
            </span>
          </div>

          <p className="text-xs text-slate-500 text-center">
            © {new Date().getFullYear()} DevPro Digital Agency. Barcha huquqlar himoyalangan. 3D & AI Web platformasi.
          </p>

          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-lg glass-card text-slate-400 hover:text-white hover:border-white/20 transition-all">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg glass-card text-slate-400 hover:text-white hover:border-white/20 transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg glass-card text-slate-400 hover:text-white hover:border-white/20 transition-all">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
