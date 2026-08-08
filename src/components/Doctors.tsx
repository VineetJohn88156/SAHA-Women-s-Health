import React from 'react';
import { Award, Calendar, Stethoscope, MapPin, Building2, Phone, MessageCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Language, Doctor } from '../types';
import { doctorsData } from '../data/doctors';
import { translations } from '../data/translations';
import { DypatilLogo } from './DypatilLogo';
import { DoctorPortrait } from './DoctorPortrait';

interface DoctorsProps {
  lang: Language;
  onSelectDoctorToBook: (doctor: Doctor) => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ lang, onSelectDoctorToBook }) => {
  const t = translations[lang].doctors;
  const isHindi = lang === 'hi';
  const mainDoctor = doctorsData[0]; // Dr. Kavita

  const waUrl = `https://wa.me/919405023532?text=${encodeURIComponent(
    isHindi 
      ? "नमस्ते डॉ. कविता जी, मैं साहा (Saha) प्लेटफ़ॉर्म से परामर्श के लिए संपर्क कर रही/रहा हूँ।" 
      : "Hello Dr. Kavita, I am reaching out for women's healthcare consultation via Saha platform."
  )}`;

  return (
    <section id="doctors" className="py-20 bg-gradient-to-b from-white via-purple-50/40 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-800 bg-teal-100 px-4 py-1.5 rounded-full border border-teal-200 shadow-xs">
            {t.sectionBadge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
            {isHindi ? "हमारे मुख्य विशेषज्ञ डॉक्टर से परामर्श करें" : "Consult Our Lead Specialist Doctor"}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-2xl mx-auto">
            {isHindi 
              ? "डॉ. डी.वाई. पाटिल मेडिकल कॉलेज, अस्पताल एवं रिसर्च सेंटर की अग्रणी विशेषज्ञ से सीधी सलाह लें।" 
              : "Get expert health guidance directly from Dr. Kavita, Assistant Professor at Dr. D.Y. Patil Medical College, Hospital & Research Centre, Pimpri, Pune."}
          </p>
        </div>

        {/* Featured Main Doctor Profile Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-purple-200/80 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-0 relative">
          
          {/* Top/Left: Doctor Portrait Image */}
          <div className="md:col-span-5 relative bg-gradient-to-br from-purple-100 via-pink-50 to-purple-200 min-h-[320px] md:min-h-[440px] flex items-center justify-center overflow-hidden">
            <DoctorPortrait
              src={mainDoctor.image}
              alt={mainDoctor.name}
              className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent md:hidden pointer-events-none" />
            
            {/* Top Badge: Main Specialist */}
            <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-700 to-indigo-900 text-white px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center space-x-1.5 shadow-lg border border-purple-300/40">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{isHindi ? "मुख्य विशेषज्ञ" : "Lead Specialist"}</span>
            </div>

            {/* Bottom Overlay Info for Mobile */}
            <div className="absolute bottom-4 left-4 right-4 text-white md:hidden">
              <h3 className="text-2xl font-black">{mainDoctor.name}</h3>
              <p className="text-xs text-purple-200 font-semibold">{mainDoctor.designation}</p>
            </div>
          </div>

          {/* Right: Doctor Profile Details & Actions */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white">
            
            {/* DPU College Branding Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <DypatilLogo variant="compact" />
              <div className="text-right">
                <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
                  {mainDoctor.experience}
                </span>
              </div>
            </div>

            {/* Name & Credentials */}
            <div className="space-y-2">
              <div className="hidden md:block">
                <h3 className="text-3xl font-black text-gray-900 tracking-tight">
                  {mainDoctor.name}
                </h3>
                <p className="text-sm font-extrabold text-purple-800 mt-0.5">
                  {mainDoctor.designation} (Community Medicine)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-gray-700 bg-purple-50 px-3 py-1 rounded-lg border border-purple-100">
                  {mainDoctor.credentials}
                </span>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100 flex items-center space-x-1">
                  <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Dr. D.Y. Patil Medical College</span>
                </span>
              </div>
            </div>

            {/* Key Specialties List */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center space-x-1.5">
                <Stethoscope className="w-4 h-4 text-teal-600" />
                <span>{isHindi ? "मुख्य विशेषज्ञता क्षेत्र" : "Key Clinical Specialties"}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {mainDoctor.specialties.map((spec, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-gray-50 hover:bg-purple-50 text-gray-800 hover:text-purple-900 rounded-xl text-xs font-semibold border border-gray-200/80 transition-colors"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Contact Phone & Location */}
            <div className="p-4 bg-purple-50/80 rounded-2xl border border-purple-100 space-y-1.5 text-xs text-purple-950 font-medium">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-purple-600 shrink-0" />
                <span className="font-semibold">{mainDoctor.hospital}</span>
              </div>
              <div className="flex items-center space-x-2 pt-1 border-t border-purple-200/50">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Doctor Helpline / Contact:</span>
                <span className="font-mono font-bold text-gray-900 text-sm">+91 {mainDoctor.phone}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Book Appointment Modal Trigger */}
                <button
                  onClick={() => onSelectDoctorToBook(mainDoctor)}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-900 hover:from-purple-800 hover:to-indigo-950 text-white font-bold py-3.5 px-4 rounded-2xl shadow-md hover:shadow-lg transition-all text-xs"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{isHindi ? "अपॉइंटमेंट बुक करें" : "Book Online Consultation"}</span>
                </button>

                {/* Direct WhatsApp Chat */}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-2xl shadow-md hover:shadow-lg transition-all text-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{isHindi ? "व्हाट्सएप पर संपर्क करें" : "Chat on WhatsApp"}</span>
                </a>
              </div>

              {/* Mention Send Anonymous Message explicitly */}
              <div className="text-center pt-1">
                <a
                  href={`https://wa.me/919405023532?text=${encodeURIComponent("[ANONYMOUS QUERY] Hello Dr. Kavita, I have a confidential women's health question...")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs text-purple-700 hover:text-purple-900 font-bold hover:underline"
                >
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  <span>{isHindi ? "🔒 गुप्त / एनोनिमस संदेश भेजें (Send Anonymous Message)" : "🔒 Send Anonymous Message to Dr. Kavita"}</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
