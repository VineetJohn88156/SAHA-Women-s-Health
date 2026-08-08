import React from 'react';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface CTASectionProps {
  lang: Language;
  onOpenTracker: () => void;
  onOpenChat: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({
  lang,
  onOpenTracker,
  onOpenChat,
}) => {
  const t = translations[lang].cta;

  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-r from-purple-800 via-pink-700 to-purple-900 text-white">
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-pink-200 border border-white/20">
          <Sparkles className="w-4 h-4 text-pink-300 animate-pulse" />
          <span>100% Free • Private • Doctor Approved</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight max-w-3xl mx-auto leading-tight">
          {t.title}
        </h2>

        <p className="text-lg sm:text-xl text-purple-100 max-w-2xl mx-auto font-normal">
          {t.subtitle}
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenTracker}
            className="w-full sm:w-auto bg-white text-purple-900 font-extrabold px-9 py-4 rounded-full text-base shadow-2xl hover:bg-purple-50 transform hover:-translate-y-1 transition-all flex items-center justify-center space-x-2 group"
          >
            <span>{t.button}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenChat}
            className="w-full sm:w-auto bg-purple-900/60 backdrop-blur-md text-white font-bold px-8 py-4 rounded-full text-base border border-white/30 hover:bg-purple-900/80 transition-all"
          >
            {lang === 'hi' ? 'एआई सहायक से बात करें' : 'Chat with AI Assistant'}
          </button>
        </div>

      </div>
    </section>
  );
};
