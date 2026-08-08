import React, { useState } from 'react';
import { Menu, X, Sparkles, Calendar, Globe, User as UserIcon, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { FirebaseUser } from '../lib/firebase';
import { DypatilLogo } from './DypatilLogo';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onOpenTracker: () => void;
  onOpenChat: () => void;
  onOpenLogin: () => void;
  onOpenAppointment: () => void;
  onOpenAdmin: () => void;
  currentUser: FirebaseUser | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  onOpenTracker,
  onOpenChat,
  onOpenLogin,
  onOpenAdmin,
  currentUser,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[lang].nav;

  const navLinks = [
    { name: t.home, href: '#home' },
    { name: t.features, href: '#features' },
    { name: t.testimonials, href: '#testimonials' },
    { name: t.doctors, href: '#doctors' },
    { name: t.videos, href: '#videos' },
    { name: t.contact, href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-purple-100/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* D.Y. Patil Medical College Logo at Top Left */}
          <a href="#home" className="flex items-center space-x-3 group py-1">
            <DypatilLogo variant="header" />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-purple-700 font-medium text-sm transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-purple-600 hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Items (Desktop) */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Language Switcher */}
            <div className="flex items-center bg-purple-50 p-1 rounded-full border border-purple-200 text-xs font-semibold">
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  lang === 'en'
                    ? 'bg-purple-700 text-white shadow-xs'
                    : 'text-purple-700 hover:text-purple-900'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('hi')}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  lang === 'hi'
                    ? 'bg-purple-700 text-white shadow-xs'
                    : 'text-purple-700 hover:text-purple-900'
                }`}
              >
                हि
              </button>
            </div>

            {/* Start Tracking Quick Button */}
            <button
              onClick={onOpenTracker}
              className="flex items-center space-x-1.5 text-xs font-semibold text-purple-700 bg-purple-100 hover:bg-purple-200 px-3.5 py-2 rounded-full transition-colors border border-purple-200"
            >
              <Calendar className="w-3.5 h-3.5 text-purple-600" />
              <span>{t.startTracking}</span>
            </button>

            {/* AI Assistant Quick Button */}
            <button
              onClick={onOpenChat}
              className="flex items-center space-x-1.5 text-xs font-semibold text-pink-700 bg-pink-50 hover:bg-pink-100 px-3.5 py-2 rounded-full transition-colors border border-pink-200"
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
              <span>{t.chatAI}</span>
            </button>

            {/* Admin Portal Quick Button */}
            <button
              onClick={onOpenAdmin}
              className="flex items-center space-x-1.5 text-xs font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 px-3.5 py-2 rounded-full transition-colors border border-amber-300"
            >
              <span>👑</span>
              <span>Admin</span>
            </button>

            {/* Login / Profile Button */}
            <button
              onClick={onOpenLogin}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-purple-600 to-purple-800 text-white text-xs font-semibold px-4 py-2 rounded-full hover:shadow-lg hover:shadow-purple-200 transition-all transform hover:-translate-y-0.5"
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>
                {currentUser
                  ? (currentUser.displayName || currentUser.email?.split('@')[0] || 'Profile')
                  : t.login}
              </span>
              {currentUser && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping ml-0.5" />
              )}
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center space-x-2">
            {/* Language Switcher for mobile top bar */}
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center space-x-1 text-xs font-bold text-purple-700 bg-purple-100 px-2.5 py-1.5 rounded-full border border-purple-200"
            >
              <Globe className="w-3 h-3" />
              <span>{lang === 'en' ? 'हि' : 'EN'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-purple-700 hover:bg-purple-50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-purple-100 px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
          <div className="space-y-1 py-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-700"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-purple-100 flex flex-col space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTracker();
              }}
              className="w-full flex items-center justify-center space-x-2 bg-purple-100 text-purple-800 font-semibold py-2.5 rounded-xl text-sm border border-purple-200"
            >
              <Calendar className="w-4 h-4 text-purple-600" />
              <span>{t.startTracking}</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="w-full flex items-center justify-center space-x-2 bg-pink-50 text-pink-700 font-semibold py-2.5 rounded-xl text-sm border border-pink-200"
            >
              <Sparkles className="w-4 h-4 text-pink-500 animate-pulse" />
              <span>{t.chatAI}</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full flex items-center justify-center space-x-2 bg-amber-100 text-amber-900 font-bold py-2.5 rounded-xl text-sm border border-amber-300"
            >
              <span>👑</span>
              <span>Admin Portal</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-semibold py-2.5 rounded-xl text-sm shadow-md"
            >
              <UserIcon className="w-4 h-4" />
              <span>
                {currentUser
                  ? (currentUser.displayName || currentUser.email?.split('@')[0] || 'My Account')
                  : t.login}
              </span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
