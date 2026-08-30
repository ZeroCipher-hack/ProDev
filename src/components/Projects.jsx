import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Eye, Sparkles, Filter } from 'lucide-react';

const categories = [
  { id: 'all', label: 'Barchasi' },
  { id: 'landing', label: 'Landing Page' },
  { id: 'webapp', label: 'Web ilovalar' },
  { id: 'ecommerce', label: 'E-commerce' },
];

const projectsData = [
  {
    id: 1,
    title: 'CyberShield AI Cloud Dashboard',
    category: 'webapp',
    categoryLabel: 'Web ilovalar',
    description: "Kiberxavfsizlik tahdidlarini real vaqt rejimida tahlil qiluvchi va AI yordamida bloklovchi SIEM platforma interfeysi.",
    tags: ['React', 'Three.js', 'Python', 'AI Engine'],
    color: 'from-purple-600 to-indigo-600',
    accentColor: '#7C5CFC',
    metrics: '99.9% Protection',
    imageBg: 'bg-gradient-to-tr from-[#0d0d2b] via-[#1a0f3d] to-[#050515]',
  },
  {
    id: 2,
    title: 'Neuron 3D Metaverse Landing',
    category: 'landing',
    categoryLabel: 'Landing Page',
    description: "Web3 va VR startap loyihasi uchun 3D interaktiv mahsulot presentation va investorlar uchun portal.",
    tags: ['React 18', 'R3F', 'GSAP', 'Tailwind'],
    color: 'from-cyan-500 to-blue-600',
    accentColor: '#00F0FF',
    metrics: '3.2x Conversion',
    imageBg: 'bg-gradient-to-tr from-[#051829] via-[#0d2a45] to-[#050515]',
  },
  {
    id: 3,
    title: 'LuxeStore Global E-Commerce',
    category: 'ecommerce',
    categoryLabel: 'E-commerce',
    description: "Xalqaro brendlar uchun 3D mahsulot ko'rish funksiyasiga ega yuqori tezlikdagi onlayn gipermarket platformasi.",
    tags: ['Next.js', 'Stripe', 'Three.js', 'Node.js'],
    color: 'from-pink-500 to-purple-600',
    accentColor: '#FF2A85',
    metrics: '+150% Sales Boost',
    imageBg: 'bg-gradient-to-tr from-[#2a0518] via-[#420a28] to-[#050515]',
  },
  {
    id: 4,
    title: 'FinTech Quant Trading Bot',
    category: 'webapp',
    categoryLabel: 'Web ilovalar',
    description: "Kriptovalyuta va birjalar uchun algoritmlik savdo va portfel boshqaruv platformasi.",
    tags: ['Vue 3', 'Python', 'FastAPI', 'WebSockets'],
    color: 'from-[#00F0FF] to-emerald-500',
    accentColor: '#00E676',
    metrics: '0.02ms Speed',
    imageBg: 'bg-gradient-to-tr from-[#05291f] via-[#0f4534] to-[#050515]',
  },
  {
    id: 5,
    title: 'AeroSpace Drone Control Center',
    category: 'landing',
    categoryLabel: 'Landing Page',
    description: "Avtonom dronlar boshqaruvi va 3D xarita monitoringi uchun yaratilgan futuristik portal sahifasi.",
    tags: ['React', 'WebGL', 'Mapbox', 'Tailwind'],
    color: 'from-amber-500 to-red-500',
    accentColor: '#FFB800',
    metrics: 'Real-time GPS',
    imageBg: 'bg-gradient-to-tr from-[#291b05] via-[#452e0f] to-[#050515]',
  },
  {
    id: 6,
    title: 'OmniPay Crypto-Fiat Gateway',
    category: 'ecommerce',
    categoryLabel: 'E-commerce',
    description: "B2B va B2C to'lovlar uchun kriptovalyuta va bank kartalari bir vaqtning o'zida integratsiyalashgan to'lov tizimi.",
    tags: ['React', 'Solidity', 'Express', 'Tailwind'],
    color: 'from-violet-600 to-cyan-500',
    accentColor: '#997BFF',
    metrics: 'Zero-fee API',
    imageBg: 'bg-gradient-to-tr from-[#1b0d3d] via-[#29145c] to-[#050515]',
  },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#05050f]/60">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#7C5CFC]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-[#00F0FF]/30 bg-[#00F0FF]/10 mb-4">
              <span className="text-xs font-mono font-semibold text-[#00F0FF] uppercase tracking-wider">
                // Loyihalarimiz Portfoliosi
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
              Biz Yaratgan{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#7C5CFC]">
                Noyob Mahsulotlar
              </span>
            </h2>
          </div>

          {/* Filter Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 glass-card p-1.5 rounded-2xl border-white/10 self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {activeCategory === cat.id && (
                  <motion.div
                    layoutId="activeFilterTab"
                    className="absolute inset-0 bg-gradient-to-r from-[#7C5CFC] to-[#4F26E9] rounded-xl shadow-glow -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filtered Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl overflow-hidden glass-card-hover group flex flex-col justify-between border-white/10 hover:border-[#7C5CFC]/40"
              >
                {/* Visual Header / Mockup Banner */}
                <div className={`h-52 w-full ${project.imageBg} relative p-6 flex flex-col justify-between overflow-hidden border-b border-white/10`}>
                  {/* Glowing background circles */}
                  <div
                    className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-2xl opacity-40 group-hover:opacity-80 transition-opacity"
                    style={{ backgroundColor: project.accentColor }}
                  />

                  <div className="flex items-center justify-between z-10">
                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10">
                      {project.categoryLabel}
                    </span>
                    <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-[#7C5CFC]/20 text-[#00F0FF] border border-[#7C5CFC]/30">
                      {project.metrics}
                    </span>
                  </div>

                  {/* Stylized Center Graphic Simulation */}
                  <div className="relative z-10 my-auto text-center transform group-hover:scale-105 transition-transform duration-300">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
                      <Sparkles className="w-8 h-8" style={{ color: project.accentColor }} />
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00F0FF] transition-colors font-sans">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-slate-300 border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <button className="text-xs font-semibold text-[#00F0FF] flex items-center gap-1.5 hover:underline">
                        <Eye className="w-3.5 h-3.5" /> Demo Ko'rish
                      </button>
                      <button className="p-2 rounded-lg glass-card text-slate-400 hover:text-white transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
