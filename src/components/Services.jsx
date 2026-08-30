import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Code, Bot, Smartphone, Cloud, Layers, ArrowUpRight } from 'lucide-react';

const servicesData = [
  {
    id: 'cybersecurity',
    icon: ShieldCheck,
    title: 'Cybersecurity & Audit',
    description: "Tizimlaringizni kiberhujumlardan himoya qilish, penetratsion testlar o'tkazish va zaifliklarni aniqlash.",
    color: '#7C5CFC',
    tag: 'Xavfsizlik',
  },
  {
    id: 'fullstack',
    icon: Code,
    title: 'Full-Stack Web Ilovalar',
    description: 'Yuqori yuklamalarga chidamli, tezkor va miqyoslanuvchan web platformalar, CRM hamda ERP tizimlar.',
    color: '#00F0FF',
    tag: 'Web Dev',
  },
  {
    id: 'ai-ml',
    icon: Bot,
    title: 'AI & Machine Learning',
    description: "Biznes jarayonlarini avtomatlashtiruvchi AI agentlar, LLM va bashorat qilish tizimlarini joriy etish.",
    color: '#FF2A85',
    tag: 'Sun\'iy Intellekt',
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Mobile Ilovalar',
    description: 'iOS va Android platformalari uchun qulay interfeysli, yuqori unumdorlikka ega mobil ilovalar.',
    color: '#FFB800',
    tag: 'Mobile Dev',
  },
  {
    id: 'cloud',
    icon: Cloud,
    title: 'Cloud & DevOps Automation',
    description: 'AWS, Google Cloud va Docker/Kubernetes infratuzilmasini sozlash, avtomatik CI/CD uzluksiz integratsiyasi.',
    color: '#00E676',
    tag: 'Cloud & Infra',
  },
  {
    id: 'ui3d',
    icon: Layers,
    title: 'UI/UX & 3D Interactive Web',
    description: 'Foydalanuvchilarni mahtun etuvchi zamonaviy UI/UX dizaynlar hamda interfaol 3D web-sahifalar.',
    color: '#997BFF',
    tag: 'Creative 3D',
  },
];

// Tilt Card Component calculating mouse position for perspective rotation
function TiltCard({ service, index }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;

    const centerX = box.width / 2;
    const centerY = box.height / 2;

    const rotX = ((y - centerY) / centerY) * -12; // Max 12deg tilt
    const rotY = ((x - centerX) / centerX) * 12;

    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const IconComponent = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: 'transform 0.15s ease-out',
        }}
        className="h-full glass-card p-8 rounded-2xl glass-card-hover relative group flex flex-col justify-between overflow-hidden cursor-pointer"
      >
        {/* Subtle background glow highlight */}
        <div
          className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
          style={{ backgroundColor: service.color }}
        />

        <div>
          {/* Header Tag & Icon */}
          <div className="flex items-center justify-between mb-6">
            <div
              className="w-14 h-14 rounded-2xl p-[1px] flex items-center justify-center shadow-md"
              style={{ background: `linear-gradient(135deg, ${service.color}, transparent)` }}
            >
              <div className="w-full h-full bg-[#05050a] rounded-[15px] flex items-center justify-center">
                <IconComponent className="w-7 h-7" style={{ color: service.color }} />
              </div>
            </div>

            <span className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 text-slate-400 bg-white/5">
              {service.tag}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00F0FF] transition-colors font-sans">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-slate-300 text-sm leading-relaxed mb-6">
            {service.description}
          </p>
        </div>

        {/* Footer Link */}
        <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">
          <span>Batafsil ma'lumot</span>
          <div className="w-8 h-8 rounded-lg glass-card flex items-center justify-center group-hover:bg-[#7C5CFC] group-hover:text-white transition-all">
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-[#7C5CFC]/30 bg-[#7C5CFC]/10 mb-4">
            <span className="text-xs font-mono font-semibold text-[#00F0FF] uppercase tracking-wider">
              // Bizning Xizmatlar
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-sans">
            Zamonaviy IT va AI{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C5CFC] to-[#00F0FF]">
              Imkoniyatlari
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Loyihangiz g'oyasidan boshlab to to'liq avtonom ishga tushirishgacha bo'lgan barcha bosqichlarda professional xizmatlar.
          </p>
        </div>

        {/* 6 Glass-Card Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <TiltCard key={service.id} service={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
