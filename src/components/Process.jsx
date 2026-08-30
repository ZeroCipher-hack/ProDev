import React from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, Code2, ShieldAlert, Rocket } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Analiz & Strategiya',
    description: "Loyiha talablarini chuqur o'rganish, maqsadli auditoriya tahlili va texnik arxitektura rejasini tuzish.",
    icon: Search,
    color: '#7C5CFC',
  },
  {
    num: '02',
    title: 'UI/UX & 3D Prototip',
    description: "Futuristik 3D elementlar, interaktiv mikro-animatsiyalar va foydalanuvchilar uchun qulay dizayn tayyorlash.",
    icon: Compass,
    color: '#00F0FF',
  },
  {
    num: '03',
    title: 'Arxitektura & Kodlash',
    description: "Clean Code standartlari, yuqori tezlikdagi API, AI algoritmlari va bulutli backend infratuzilmasini yaratish.",
    icon: Code2,
    color: '#FF2A85',
  },
  {
    num: '04',
    title: 'Testlash & Xavfsizlik',
    description: "Kiberxavfsizlik auditi, stress-testlar va barcha qurilmalarda moslashuvchanlikni qat'iy tekshirish.",
    icon: ShieldAlert,
    color: '#FFB800',
  },
  {
    num: '05',
    title: 'Ishga Tushirish & Support',
    description: "Production serverga yuklash, CI/CD avtomatlashtirish hamda 24/7 uzluksiz texnik qo'llab-quvvatlash.",
    icon: Rocket,
    color: '#00E676',
  },
];

export function Process() {
  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-[#7C5CFC]/30 bg-[#7C5CFC]/10 mb-4">
            <span className="text-xs font-mono font-semibold text-[#7C5CFC] uppercase tracking-wider">
              // Ish Metodologiyamiz
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-sans">
            G'oyadan To{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C5CFC] via-[#997BFF] to-[#00F0FF]">
              Mukammal Natijagacha
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Har bir loyihamiz 5 ta aniq belgilangan bosqich orqali yuqori sifat va belgilangan muddatda yetkaziladi.
          </p>
        </div>

        {/* 5 Step Step-by-Step Flow */}
        <div className="relative">
          
          {/* Connecting Dashed Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 transform -translate-y-12 z-0">
            <svg className="w-full h-8" fill="none">
              <line
                x1="5%"
                y1="50%"
                x2="95%"
                y2="50%"
                stroke="url(#dashed-gradient)"
                strokeWidth="3"
                className="animate-dash"
              />
              <defs>
                <linearGradient id="dashed-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7C5CFC" />
                  <stop offset="50%" stopColor="#00F0FF" />
                  <stop offset="100%" stopColor="#00E676" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => {
              const IconComp = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Step Node Icon Box */}
                  <div className="relative mb-6">
                    <div
                      className="w-20 h-20 rounded-2xl glass-card border-white/15 p-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-glow"
                    >
                      <div className="w-full h-full bg-[#08081a] rounded-[13px] flex items-center justify-center relative overflow-hidden">
                        <IconComp className="w-8 h-8" style={{ color: step.color }} />
                        <div
                          className="absolute inset-0 opacity-10 group-hover:opacity-30 transition-opacity pointer-events-none"
                          style={{ backgroundColor: step.color }}
                        />
                      </div>
                    </div>

                    {/* Step Number Badge */}
                    <div
                      className="absolute -top-3 -right-3 w-8 h-8 rounded-full font-mono text-xs font-bold text-white flex items-center justify-center border border-white/20 shadow-md"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.num}
                    </div>
                  </div>

                  {/* Step Title & Description */}
                  <h3 className="text-lg font-bold text-white mb-2 font-sans group-hover:text-[#00F0FF] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
