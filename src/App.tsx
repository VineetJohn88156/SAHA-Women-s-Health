import React, { useState, useEffect } from 'react';
import { Language, Doctor } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { Doctors } from './components/Doctors';
import { VideosSection } from './components/VideosSection';
import { HealthQuiz } from './components/HealthQuiz';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

import { CycleTrackerModal } from './components/CycleTrackerModal';
import { AiChatDrawer } from './components/AiChatDrawer';
import { AppointmentModal } from './components/AppointmentModal';
import { LoginModal } from './components/LoginModal';
import { AdminPortalModal } from './components/AdminPortalModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';

import { auth, onAuthStateChanged, FirebaseUser } from './lib/firebase';

export default function App() {
  const [lang, setLang] = useState<Language>('en');

  // Firebase Auth State
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);

  // Modal & Drawer State
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginIntentReason, setLoginIntentReason] = useState<string | null>(null);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState<Doctor | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  const triggerRequireLogin = (reason: string) => {
    setLoginIntentReason(reason);
    setLoginOpen(true);
  };

  const handleOpenAppointment = (doc?: Doctor) => {
    if (doc) {
      setSelectedDoctorForBooking(doc);
    }
    setAppointmentOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F5FF] text-gray-900 font-sans selection:bg-purple-200 selection:text-purple-900">
      
      {/* Navigation Header */}
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenTracker={() => setTrackerOpen(true)}
        onOpenChat={() => setChatOpen(true)}
        onOpenLogin={() => {
          setLoginIntentReason(null);
          setLoginOpen(true);
        }}
        onOpenAppointment={() => handleOpenAppointment()}
        onOpenAdmin={() => setAdminOpen(true)}
        currentUser={currentUser}
      />

      {/* Hero Section */}
      <Hero
        lang={lang}
        onOpenTracker={() => setTrackerOpen(true)}
        onOpenChat={() => setChatOpen(true)}
        onOpenAppointment={() => handleOpenAppointment()}
      />

      {/* Features Section */}
      <Features
        lang={lang}
        onOpenTracker={() => setTrackerOpen(true)}
        onOpenChat={() => setChatOpen(true)}
      />

      {/* Testimonials / Success Stories Section */}
      <Testimonials lang={lang} />

      {/* Doctors & Specialists Section */}
      <Doctors
        lang={lang}
        onSelectDoctorToBook={(doc) => handleOpenAppointment(doc)}
      />

      {/* Educational Health Awareness Quiz Tool */}
      <HealthQuiz
        lang={lang}
        onOpenTracker={() => setTrackerOpen(true)}
        onOpenChat={() => setChatOpen(true)}
        onOpenAppointment={() => handleOpenAppointment()}
        currentUser={currentUser}
        onRequireLogin={triggerRequireLogin}
      />

      {/* Videos Section */}
      <VideosSection lang={lang} />

      {/* Final Call To Action Banner */}
      <CTASection
        lang={lang}
        onOpenTracker={() => setTrackerOpen(true)}
        onOpenChat={() => setChatOpen(true)}
      />

      {/* Footer */}
      <Footer
        lang={lang}
        onOpenTracker={() => setTrackerOpen(true)}
        onOpenChat={() => setChatOpen(true)}
        onOpenAppointment={() => handleOpenAppointment()}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* Floating WhatsApp Toggle Button */}
      <WhatsAppWidget lang={lang} />

      {/* Interactive Modals */}
      <CycleTrackerModal
        isOpen={trackerOpen}
        onClose={() => setTrackerOpen(false)}
        lang={lang}
        currentUser={currentUser}
      />

      <AiChatDrawer
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        lang={lang}
      />

      <AppointmentModal
        isOpen={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
        selectedDoctor={selectedDoctorForBooking}
        lang={lang}
        currentUser={currentUser}
        onRequireLogin={triggerRequireLogin}
      />

      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        lang={lang}
        currentUser={currentUser}
        intentReason={loginIntentReason}
      />

      <AdminPortalModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        lang={lang}
        currentUser={currentUser}
      />

    </div>
  );
}
