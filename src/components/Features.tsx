import React, { useState } from 'react';
import { Brain, Sparkles, MessageCircle, Shield, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { FeatureDetailModal } from './FeatureDetailModal';

interface FeaturesProps {
  lang: Language;
  onOpenTracker: () => void;
  onOpenChat: () => void;
}

export const Features: React.FC<FeaturesProps> = ({
  lang,
  onOpenTracker,
  onOpenChat,
}) => {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const t = translations[lang].features;

  const featureCards = [
    {
      id: "tracking",
      icon: Brain,
      title: t.card1Title,
      description: t.card1Desc,
      gradient: "from-purple-500 to-indigo-600",
      bgLight: "bg-purple-50/80",
      borderHover: "hover:border-purple-300",
      iconBg: "bg-purple-100 text-purple-700",
    },
    {
      id: "predictions",
      icon: Sparkles,
      title: t.card2Title,
      description: t.card2Desc,
      gradient: "from-pink-500 to-rose-600",
      bgLight: "bg-pink-50/80",
      borderHover: "hover:border-pink-300",
      iconBg: "bg-pink-100 text-pink-700",
    },
    {
      id: "ai_assistant",
      icon: MessageCircle,
      title: t.card3Title,
      description: t.card3Desc,
      gradient: "from-teal-500 to-emerald-600",
      bgLight: "bg-teal-50/80",
      borderHover: "hover:border-teal-300",
      iconBg: "bg-teal-100 text-teal-700",
    },
    {
      id: "privacy",
      icon: Shield,
      title: t.card4Title,
      description: t.card4Desc,
      gradient: "from-indigo-500 to-purple-700",
      bgLight: "bg-indigo-50/80",
      borderHover: "hover:border-indigo-300",
      iconBg: "bg-indigo-100 text-indigo-700",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white relative">
      
      {/* Background Accent */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-700 bg-purple-100 px-3.5 py-1.5 rounded-full border border-purple-200">
            {t.sectionBadge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
            {lang === 'hi' ? 'साहा ' : 'Why Choose '}
            <span className="bg-gradient-to-r from-purple-700 via-pink-600 to-teal-600 bg-clip-text text-transparent">
              {lang === 'hi' ? 'क्यों चुनें' : 'Saha'}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium">
            {t.subtitle}
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => setSelectedFeature(card.id)}
                className={`group relative bg-white rounded-3xl p-7 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between ${card.borderHover}`}
              >
                <div className="space-y-4">
                  
                  {/* Icon Box with Gradient Background */}
                  <div className={`w-14 h-14 rounded-2xl ${card.iconBg} flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs`}>
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Learn More Link */}
                <div className="pt-6 mt-4 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-purple-700 group-hover:text-purple-900">
                  <span>{t.learnMore}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Detail Modal */}
      <FeatureDetailModal
        featureId={selectedFeature}
        onClose={() => setSelectedFeature(null)}
        lang={lang}
        onOpenTracker={onOpenTracker}
        onOpenChat={onOpenChat}
      />
    </section>
  );
};
