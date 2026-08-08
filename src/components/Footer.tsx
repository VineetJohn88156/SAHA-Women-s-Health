import React from 'react';
import { Heart, Twitter, Github, Linkedin, MessageCircle } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { DypatilLogo } from './DypatilLogo';

interface FooterProps {
  lang: Language;
  onOpenTracker: () => void;
  onOpenChat: () => void;
  onOpenAppointment: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onOpenTracker,
  onOpenChat,
  onOpenAppointment,
  onOpenAdmin,
}) => {
  const t = translations[lang].footer;

  return (
    <footer id="contact" className="bg-slate-950 text-gray-300 pt-16 pb-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* 4 Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Col 1 & 2: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <DypatilLogo variant="header" />
            </div>

            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              {t.tagline}
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-4 pt-2">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-gray-900 text-gray-400 hover:text-purple-400 hover:bg-gray-800 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-gray-900 text-gray-400 hover:text-purple-400 hover:bg-gray-800 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-gray-900 text-gray-400 hover:text-purple-400 hover:bg-gray-800 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Product */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              {t.colProduct}
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-400">
              <li>
                <button onClick={onOpenChat} className="hover:text-purple-400 transition-colors">
                  {t.chat}
                </button>
              </li>
              <li>
                <button onClick={onOpenTracker} className="hover:text-purple-400 transition-colors">
                  {t.tracker}
                </button>
              </li>
              <li>
                <a href="#home" className="hover:text-purple-400 transition-colors">
                  {t.survey}
                </a>
              </li>
              <li>
                <a href="#videos" className="hover:text-purple-400 transition-colors">
                  {t.resources}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              {t.colResources}
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-400">
              <li><a href="#videos" className="hover:text-purple-400 transition-colors">{t.guides}</a></li>
              <li><a href="#features" className="hover:text-purple-400 transition-colors">{t.privacyPolicy}</a></li>
              <li><a href="#videos" className="hover:text-purple-400 transition-colors">{t.blog}</a></li>
              <li><a href="#contact" className="hover:text-purple-400 transition-colors">{t.helpCenter}</a></li>
            </ul>
          </div>

          {/* Col 4: Support */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              {t.colSupport}
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-400">
              <li>
                <button onClick={onOpenAppointment} className="hover:text-purple-400 transition-colors">
                  {t.contactUs}
                </button>
              </li>
              <li>
                <button onClick={onOpenAdmin} className="text-amber-400 hover:text-amber-300 font-bold transition-colors flex items-center space-x-1">
                  <span>👑 Admin Portal</span>
                </button>
              </li>
              <li><a href="#testimonials" className="hover:text-purple-400 transition-colors">{t.feedback}</a></li>
              <li><a href="#features" className="hover:text-purple-400 transition-colors">{t.faqs}</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>{t.rights}</p>
          <div className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>for women's health</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
