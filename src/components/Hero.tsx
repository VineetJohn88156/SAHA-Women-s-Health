import React from 'react';
import { Sparkles, Calendar, MessageSquare, ShieldCheck, Heart, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { DypatilLogo } from './DypatilLogo';

interface HeroProps {
  lang: Language;
  onOpenTracker: () => void;
  onOpenChat: () => void;
  onOpenAppointment: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  onOpenTracker,
  onOpenChat,
  onOpenAppointment,
}) => {
  const t = translations[lang].hero;

  return (
    <section id="home" className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-purple-50/80 via-white to-pink-50/40">
      
      {/* Background Decorative Radial Blobs */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-200/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-48 right-10 w-[400px] h-[400px] bg-pink-200/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Action Controls */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Small Badge Pill */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 via-pink-100 to-purple-50 border border-purple-200/80 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-purple-800 shadow-xs">
              <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
              <span>{t.pill}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.15]">
              <span className="bg-gradient-to-r from-purple-700 via-pink-600 to-teal-600 bg-clip-text text-transparent">
                {t.titleMain}
              </span>
              <br className="hidden sm:inline" />
              <span className="text-gray-900">
                {t.titleSub}
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-gray-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.description}
            </p>

            {/* Tagline */}
            <div className="p-3.5 bg-purple-50/90 rounded-2xl border border-purple-100 inline-block text-sm font-medium text-purple-900">
              ✨ {t.tagline}
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={onOpenTracker}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-900 text-white font-bold px-7 py-3.5 rounded-full text-sm shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 transform hover:-translate-y-0.5 transition-all group"
              >
                <span>{t.btnPrimary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenChat}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/90 backdrop-blur-md text-purple-900 font-bold px-6 py-3.5 rounded-full text-sm border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50 shadow-xs transition-all"
              >
                <MessageSquare className="w-4 h-4 text-purple-700" />
                <span>{t.btnSecondary}</span>
              </button>

              {/* Direct WhatsApp Doctor Link */}
              <a
                href="https://wa.me/919405023532"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-full text-sm shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Dr. Kavita</span>
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-6 border-t border-purple-100 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-gray-600 font-semibold">
              <div className="flex items-center space-x-1.5 text-purple-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Doctor Approved</span>
              </div>
              <div className="flex items-center space-x-1.5 text-purple-700">
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                <span>AI Verified</span>
              </div>
              <div className="flex items-center space-x-1.5 text-purple-700">
                <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                <span>100% Free & Private</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual & Floating Glass Badges */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Glowing Soft Background Glow */}
            <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-purple-400/30 via-pink-400/30 to-amber-300/20 blur-2xl absolute animate-pulse pointer-events-none" />

            {/* Central Circle Illustration Frame */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-purple-200 via-pink-100 to-purple-50 p-3 shadow-2xl border border-white">
              <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center p-6 text-center shadow-inner relative overflow-hidden space-y-2">
                
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#7c3aed_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* DPU College Emblem */}
                <DypatilLogo variant="compact" />

                {/* Dr. Kavita Badge */}
                <div className="z-10 bg-purple-50/90 backdrop-blur-xs p-3 rounded-2xl border border-purple-200 shadow-sm max-w-[240px]">
                  <p className="text-sm font-black text-purple-950">
                    Dr. Kavita
                  </p>
                  <p className="text-[11px] font-extrabold text-purple-800">
                    Assistant Professor
                  </p>
                  <p className="text-[10px] text-gray-600 font-medium mt-0.5">
                    Community Medicine Dept, DPU
                  </p>
                </div>

              </div>
            </div>

            {/* Floating Glass Badge 1 (Top Left): Smart Predictions */}
            <div className="absolute top-4 left-0 sm:-left-6 bg-white/90 backdrop-blur-md border border-purple-100 p-3.5 rounded-2xl shadow-xl flex items-center space-x-3 transform hover:scale-105 transition-transform animate-float">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 font-bold">
                📊
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">{t.smartPredictions}</p>
                <p className="text-[11px] text-purple-600 font-semibold">High Cycle Accuracy</p>
              </div>
            </div>

            {/* Floating Glass Badge 2 (Bottom Right): AI Health Assistant */}
            <div className="absolute bottom-4 right-0 sm:-right-6 bg-white/90 backdrop-blur-md border border-pink-100 p-3.5 rounded-2xl shadow-xl flex items-center space-x-3 transform hover:scale-105 transition-transform animate-float-delay">
              <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center text-pink-700 font-bold">
                🤖
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">{t.aiAssistant}</p>
                <p className="text-[11px] text-pink-600 font-semibold">Instant Doctor Guidance</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
