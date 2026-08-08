import React, { useState } from 'react';
import { Star, Quote, Globe2, Heart, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { testimonialsData } from '../data/testimonials';
import { translations } from '../data/translations';

interface TestimonialsProps {
  lang: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ lang }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'app_user' | 'ivf_patient'>('all');
  const t = translations[lang].testimonials;

  const filteredTestimonials = testimonialsData.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'app_user') return item.category === 'app_user';
    if (activeFilter === 'ivf_patient') return item.category === 'ivf_patient' || item.category === 'fertility';
    return true;
  });

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-purple-50/50 via-white to-pink-50/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-pink-700 bg-pink-100 px-3.5 py-1.5 rounded-full border border-pink-200">
            {t.sectionBadge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium">
            {t.subtitle}
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex justify-center space-x-2 sm:space-x-4">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeFilter === 'all'
                ? 'bg-purple-700 text-white shadow-md shadow-purple-200'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-purple-50'
            }`}
          >
            {t.filterAll} ({testimonialsData.length})
          </button>

          <button
            onClick={() => setActiveFilter('app_user')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeFilter === 'app_user'
                ? 'bg-purple-700 text-white shadow-md shadow-purple-200'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-purple-50'
            }`}
          >
            {t.filterAppUsers}
          </button>

          <button
            onClick={() => setActiveFilter('ivf_patient')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeFilter === 'ivf_patient'
                ? 'bg-purple-700 text-white shadow-md shadow-purple-200'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-purple-50'
            }`}
          >
            {t.filterIVF}
          </button>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl border border-purple-100 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="space-y-4">
                
                {/* User Header & Location */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 text-base group-hover:text-purple-700 transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-xs text-gray-500 font-medium mt-0.5">
                      <Globe2 className="w-3.5 h-3.5 text-purple-500" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex text-amber-400 space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* User Type Badge */}
                <div className="inline-block px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-semibold border border-purple-200">
                  {item.userType}
                </div>

                {/* Testimonial Quote Text */}
                <div className="relative pt-2">
                  <Quote className="w-6 h-6 text-purple-200 absolute -top-1 -left-1 -z-10" />
                  <p className="text-sm text-gray-700 italic leading-relaxed pl-2">
                    "{item.text}"
                  </p>
                </div>

              </div>

              {/* Month & Year Stamp */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-medium">
                <span>Verified Patient / User</span>
                <span className="font-semibold text-purple-600">{item.monthYear}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge Banner */}
        <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-indigo-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden text-center space-y-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.25),transparent_50%)] pointer-events-none" />
          
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-pink-200 border border-white/10">
            <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
            <span>Global Trust & Care</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t.trustTitle}
          </h3>

          <p className="text-sm sm:text-base text-purple-100 max-w-2xl mx-auto">
            {t.trustSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs font-semibold text-purple-200">
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>India</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>United Kingdom</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>United States</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>UAE (Dubai)</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Canada & Europe</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
