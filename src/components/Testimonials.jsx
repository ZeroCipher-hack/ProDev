import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Javohir Mamadaliyev',
    role: 'CEO & Co-founder',
    company: 'PayTech Solutions',
    rating: 5,
    quote: "DevPro jamoasi bizning to'lov tizimimiz uchun AI va Cybersecurity modulini 2 oy ichida noldan muvaffaqiyatli qurib berishdi. Platformamiz tezligi 3 barobarga oshdi!",
    avatarBg: 'from-purple-500 to-indigo-600',
    initials: 'JM',
  },
  {
    id: 2,
    name: 'Elena Rostova',
    role: 'Product Lead',
    company: 'MetaVerse Global',
    rating: 5,
    quote: "3D Landing page va WebGL interfeys sifati kutilganimizdan ham a'lo bo'ldi. Investorlar uchun o'tkazilgan taqdimotda landing sahifamiz hammaga katta taassurot qoldirdi.",
    avatarBg: 'from-cyan-500 to-blue-600',
    initials: 'ER',
  },
  {
    id: 3,
    name: 'Sardorbek Rahimov',
    role: 'CTO',
    company: 'AgroLogistics Inc',
    rating: 5,
    quote: "DevOps avtomatlashtirish va cloud arxitekturasi o'ta professional darajada bajarildi. Serverlarimiz yuklamalarga 99.99% barqarorlik bilan bardosh bermoqda.",
    avatarBg: 'from-pink-500 to-rose-600',
    initials: 'SR',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-[#05050f]/80">
      {/* Glow Blob Background */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00F0FF]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-[#FF2A85]/30 bg-[#FF2A85]/10 mb-4">
            <span className="text-xs font-mono font-semibold text-[#FF2A85] uppercase tracking-wider">
              // Mijozlarimiz Fikri
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-sans">
            Bizga Ishongan{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2A85] to-[#7C5CFC]">
              Hamkorlarimiz
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Yetakchi kompaniyalar va startaplar DevPro agentligining professional yechimlarini tanlaydilar.
          </p>
        </div>

        {/* 3 Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card p-8 rounded-2xl glass-card-hover flex flex-col justify-between relative border-white/10 group"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-[#7C5CFC]/20 absolute top-6 right-6 group-hover:text-[#7C5CFC]/40 transition-colors" />

              <div>
                {/* Star Ratings */}
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#FFB800] fill-[#FFB800]" />
                  ))}
                </div>

                {/* Quote Content */}
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic mb-8 relative z-10">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-tr ${item.avatarBg} flex items-center justify-center text-white font-bold font-mono text-sm shadow-md`}
                >
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-base font-bold text-white font-sans flex items-center gap-1.5">
                    {item.name}
                    <CheckCircle className="w-4 h-4 text-[#00F0FF]" />
                  </h4>
                  <p className="text-xs text-slate-400">
                    {item.role} · <span className="text-[#7C5CFC] font-semibold">{item.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
