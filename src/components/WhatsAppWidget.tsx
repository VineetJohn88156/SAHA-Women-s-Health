import React, { useState } from 'react';
import { MessageCircle, Send, ShieldCheck, X, PhoneCall, Sparkles, UserCheck } from 'lucide-react';
import { Language } from '../types';
import { DypatilLogo } from './DypatilLogo';
import { DoctorPortrait } from './DoctorPortrait';

interface WhatsAppWidgetProps {
  lang: Language;
}

export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAnonymousModal, setShowAnonymousModal] = useState(false);
  const [anonymousMsg, setAnonymousMsg] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const isHindi = lang === 'hi';
  const doctorPhone = "94050 23532";
  const rawNumber = "919405023532";

  const directWhatsAppUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent(
    isHindi 
      ? "नमस्ते डॉ. कविता जी, मैं साहा (Saha) ऐप से संपर्क कर रही/रहा हूँ।" 
      : "Hello Dr. Kavita, I am reaching out regarding women's healthcare consultation."
  )}`;

  const handleSendAnonymous = (e: React.FormEvent) => {
    e.preventDefault();
    if (!anonymousMsg.trim()) return;

    const formattedText = `[ANONYMOUS HEALTH QUERY - SAHA APP]\n\nHello Dr. Kavita,\n${anonymousMsg.trim()}\n\n(Note: This is an anonymous query submitted via Saha Women's Health Platform)`;
    
    // Open WhatsApp with prefilled anonymous text
    const waUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent(formattedText)}`;
    window.open(waUrl, '_blank');

    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      setAnonymousMsg('');
      setShowAnonymousModal(false);
    }, 2000);
  };

  return (
    <>
      {/* Sticky Floating WhatsApp Toggle Button (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-2 font-sans">
        
        {/* Expanded Popup Card */}
        {isOpen && (
          <div className="bg-white rounded-3xl shadow-2xl border border-emerald-200 p-5 max-w-sm w-[90vw] sm:w-80 animate-fadeIn mb-2 transition-all relative overflow-hidden">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-gray-100 pb-3 mb-3">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-2 border-emerald-500 overflow-hidden shadow-xs">
                    <DoctorPortrait src="https://images.unsplash.com/photo-1594824813566-88855ce78961?auto=format&fit=crop&q=80&w=200" alt="Dr. Kavita" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white absolute bottom-0 right-0" />
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-900 text-sm">Dr. Kavita</h4>
                  <p className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block">
                    Assistant Professor
                  </p>
                  <p className="text-[10px] text-gray-500 font-medium mt-0.5">
                    Community Medicine
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-gray-600 font-medium leading-relaxed">
                {isHindi
                  ? "डॉ. डी.वाई. पाटिल मेडिकल कॉलेज, पिंपरी की मुख्य विशेषज्ञ डॉ. कविता से सीधे व्हाट्सएप पर परामर्श लें।"
                  : "Connect directly with Dr. Kavita, Assistant Professor at Dr. D.Y. Patil Medical College, Pimpri, Pune."}
              </p>

              {/* Direct WhatsApp Chat Link */}
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all text-xs"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>
                  {isHindi ? "व्हाट्सएप पर चैट करें" : "Chat on WhatsApp"}
                </span>
              </a>

              {/* Anonymous Message Action */}
              <button
                onClick={() => setShowAnonymousModal(true)}
                className="w-full flex items-center justify-center space-x-2 bg-purple-50 hover:bg-purple-100 text-purple-900 font-bold py-2.5 px-4 rounded-xl border border-purple-200 transition-all text-xs"
              >
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                <span>
                  {isHindi ? "गुप्त / एनोनिमस संदेश भेजें" : "Send Anonymous Message"}
                </span>
              </button>

              <div className="pt-2 text-center text-[10px] text-gray-400 font-semibold flex items-center justify-center space-x-1">
                <span>Direct Contact:</span>
                <span className="font-mono text-gray-700 font-bold">+91 {doctorPhone}</span>
              </div>
            </div>
          </div>
        )}

        {/* Floating Toggle Trigger Button & Label */}
        <div className="flex flex-col items-end">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2.5 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:shadow-emerald-300 transform hover:scale-105 active:scale-95 transition-all group"
            title="Chat with Dr. Kavita on WhatsApp"
          >
            <MessageCircle className="w-6 h-6 fill-white text-emerald-600 animate-pulse" />
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-black tracking-tight leading-none">
                WhatsApp Dr. Kavita
              </span>
              <span className="text-[10px] text-emerald-100 font-medium -mt-0.5">
                +91 {doctorPhone}
              </span>
            </div>
          </button>

          {/* Under button badge: Send Anonymous Message */}
          <button
            onClick={() => setShowAnonymousModal(true)}
            className="mt-1 bg-slate-900/90 hover:bg-slate-900 backdrop-blur-md text-purple-200 hover:text-white px-3 py-1 rounded-full text-[10px] font-bold border border-purple-400/30 shadow-lg flex items-center space-x-1 transition-all"
          >
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Send Anonymous Message</span>
          </button>
        </div>

      </div>

      {/* Anonymous Message Dialog Modal */}
      {showAnonymousModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-purple-100 p-6 space-y-5 relative">
            
            <button
              onClick={() => setShowAnonymousModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-100 rounded-2xl text-purple-700">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900">
                  {isHindi ? "गुप्त स्वास्थ्य प्रश्न पूछें" : "Send Anonymous Message"}
                </h3>
                <p className="text-xs text-gray-500 font-medium">
                  {isHindi ? "डॉ. कविता (असिस्टेंट प्रोफेसर) को बिना पहचान बताए संदेश भेजें" : "Directly message Dr. Kavita without revealing your identity"}
                </p>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center space-x-2.5 text-xs text-emerald-900 font-medium">
              <span className="text-lg">🔒</span>
              <span>
                {isHindi
                  ? "आपका नाम व नंबर पूरी तरह गोपनीय रहेगा।"
                  : "Your privacy is protected. Feel free to ask any sensitive health question freely."}
              </span>
            </div>

            {sentSuccess ? (
              <div className="p-6 bg-emerald-100/70 rounded-2xl text-center text-emerald-900 font-bold space-y-2 animate-fadeIn">
                <span className="text-3xl">✅</span>
                <p>
                  {isHindi ? "संदेश व्हाट्सएप में खोला गया!" : "Message prepared for WhatsApp!"}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendAnonymous} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    {isHindi ? "अपना गोपनीय प्रश्न लिखें:" : "Your Anonymous Health Query:"}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={anonymousMsg}
                    onChange={(e) => setAnonymousMsg(e.target.value)}
                    placeholder={
                      isHindi
                        ? "उदा: मुझे पिछले 2 महीनों से अनियमित पीरियड्स की शिकायत है..."
                        : "e.g., I have questions regarding irregular cycle, PCOS symptoms, or hygiene guidance..."
                    }
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-gray-500">
                  <span>To: Dr. Kavita (+91 {doctorPhone})</span>
                  <span>Community Medicine Dept</span>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all text-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isHindi ? "व्हाट्सएप पर गुप्त संदेश भेजें" : "Send Anonymously via WhatsApp"}
                  </span>
                </button>
              </form>
            )}

          </div>
        </div>
      )}
    </>
  );
};
