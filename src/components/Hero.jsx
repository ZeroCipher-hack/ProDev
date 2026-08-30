import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Shield, Cpu, Code2, ArrowRight, Play, CheckCircle2, Zap, Terminal } from 'lucide-react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { HeroScene } from './3d/HeroScene';

export function Hero() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden min-h-screen flex items-center">
      {/* Background Decorative Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7C5CFC]/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#00F0FF]/15 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col items-start text-left z-10"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-[#7C5CFC]/30 bg-[#7C5CFC]/10 mb-6 shadow-glow">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]"></span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-[#997BFF] to-[#00F0FF] font-mono">
                Cybersecurity · Full-Stack · AI
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6 font-sans">
              Raqamli mahsulotingizni{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C5CFC] via-[#997BFF] to-[#00F0FF] glow-text">
                keyingi darajaga
              </span>{' '}
              olib chiqamiz
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed mb-8 max-w-xl">
              DevPro — Sun'iy intellekt, yuqori xavfsizlik va zamonaviy 3D web-arxitektura yechimlarini taklif etuvchi innovatsion IT agentligi. Biznesingiz uchun tezkor, xavfsiz va samarali tizimlar yaratamiz.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-base text-white bg-gradient-to-r from-[#7C5CFC] to-[#4F26E9] shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:scale-[1.05] active:scale-95 flex items-center justify-center gap-3 group cursor-pointer"
              >
                <span>Loyihani boshlash</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#projects"
                className="w-full sm:w-auto px-7 py-4 rounded-xl font-medium text-base text-slate-200 glass-card hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-2.5"
              >
                <Play className="w-4 h-4 text-[#00F0FF] fill-[#00F0FF]/30" />
                <span>Portfolioni ko'rish</span>
              </a>
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 w-full">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-bold text-white font-mono">50+</span>
                <span className="text-xs text-slate-400 mt-1">Muvaffaqiyatli loyihalar</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-bold text-[#00F0FF] font-mono">99.9%</span>
                <span className="text-xs text-slate-400 mt-1">Tizim barqarorligi</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-bold text-[#7C5CFC] font-mono">24/7</span>
                <span className="text-xs text-slate-400 mt-1">Qo'llab-quvvatlash</span>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Scene / Fallback */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {!isMobile ? (
              <Suspense
                fallback={
                  <div className="w-full h-[450px] flex items-center justify-center glass-card rounded-2xl">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-10 h-10 border-4 border-[#7C5CFC] border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs text-slate-400 font-mono">3D Sahna yuklanmoqda...</span>
                    </div>
                  </div>
                }
              >
                <HeroScene />
              </Suspense>
            ) : (
              /* Mobile Fallback: Lightweight high-tech SVG illustration */
              <div className="w-full p-6 glass-card rounded-2xl relative border-white/10 overflow-hidden text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-tr from-[#7C5CFC] to-[#00F0FF] p-[1px] shadow-glow flex items-center justify-center">
                  <div className="w-full h-full bg-[#05050a] rounded-[15px] flex items-center justify-center">
                    <Terminal className="w-10 h-10 text-[#00F0FF]" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">DevPro Futuristic Platform</h3>
                <p className="text-xs text-slate-400 mb-4">
                  Full-stack AI va Cybersecurity agentligi platformasi
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#7C5CFC]/20 text-[#00F0FF] text-xs font-mono">
                  <Zap className="w-3.5 h-3.5" /> High Performance Mode Active
                </div>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
