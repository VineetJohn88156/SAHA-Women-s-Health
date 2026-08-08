import React from 'react';
import { X, CheckCircle2, Shield, Brain, Sparkles, MessageSquare, Lock, HeartHandshake } from 'lucide-react';
import { Language } from '../types';

interface FeatureDetailModalProps {
  featureId: string | null;
  onClose: () => void;
  lang: Language;
  onOpenTracker: () => void;
  onOpenChat: () => void;
}

export const FeatureDetailModal: React.FC<FeatureDetailModalProps> = ({
  featureId,
  onClose,
  lang,
  onOpenTracker,
  onOpenChat,
}) => {
  if (!featureId) return null;

  const isHindi = lang === 'hi';

  const detailsMap: Record<string, { title: string; subtitle: string; icon: any; color: string; points: string[]; ctaText: string; action: 'tracker' | 'chat' }> = {
    tracking: {
      title: isHindi ? "इंटेलिजेंट साइकिल व ओव्यूलेशन ट्रैकिंग" : "Intelligent Cycle & Ovulation Tracking",
      subtitle: isHindi ? "आपके मासिक धर्म चक्र का सटीक और सहज प्रबंधन" : "Precision tracking for period start dates, fertility windows, and cycle phases.",
      icon: Brain,
      color: "from-purple-500 to-indigo-600",
      points: isHindi ? [
        "ओव्यूलेशन तिथि और फर्टाइल विंडो का उच्च सटीकता से अनुमान।",
        "ऐंठन, मूड, ऊर्जा स्तर और त्वचा की स्थिति का दैनिक लॉगिंग।",
        "अनियमित चक्रों के लिए व्यक्तिगत एल्गोरिदम अनुकूलन।",
        "हर चरण (Follicular, Ovulatory, Luteal) के अनुसार आहार और व्यायाम सुझाव।"
      ] : [
        "High-accuracy prediction of ovulation peak and 6-day fertile window.",
        "Daily logging for cramps, flow intensity, energy, mood, and skin health.",
        "Adaptive algorithms that adjust to irregular cycle lengths over time.",
        "Cycle-synced nutrition and exercise tips tailored to every phase."
      ],
      ctaText: isHindi ? "अभी ट्रैकिंग शुरू करें" : "Open Cycle Calculator",
      action: 'tracker'
    },
    predictions: {
      title: isHindi ? "स्मार्ट एआई भविष्यवाणियां" : "Smart AI Health Predictions",
      subtitle: isHindi ? "मशीन लर्निंग द्वारा आपके अनूठे शरीर पैटर्न को समझना" : "Machine learning models trained to understand your unique body rhythm.",
      icon: Sparkles,
      color: "from-pink-500 to-rose-600",
      points: isHindi ? [
        "अगले 3 से 6 महीनों के पीरियड्स की अग्रिम भविष्यवाणी।",
        "पीसीओएस (PCOS) व हार्मोनल असंतुलन के शुरुआती लक्षणों का विश्लेषण।",
        "गर्भधारण की योजना बना रही महिलाओं के लिए सर्वाधिक उपजाऊ दिनों की चेतावनी।",
        "डॉक्टर परामर्श के लिए तैयार डाउनलोड करने योग्य स्वास्थ्य रिपोर्ट।"
      ] : [
        "Forecast period dates 3 to 6 months in advance for easy travel & event planning.",
        "Early warning indicators for hormonal shifts, delayed ovulation, or PCOS trends.",
        "Optimum fertility peak notifications for family planning.",
        "Exportable PDF health charts ready to share with your gynecologist."
      ],
      ctaText: isHindi ? "ट्रैकर आज़माएं" : "Try Smart Calculator",
      action: 'tracker'
    },
    ai_assistant: {
      title: isHindi ? "24/7 एआई स्वास्थ्य सहायता (सखी)" : "24/7 AI Health Assistant (Sakhi)",
      subtitle: isHindi ? "डॉक्टर द्वारा अनुमोदित एआई साथी से तुरंत चिकित्सा मार्गदर्शन" : "Instant, empathetic, medically informed guidance at your fingertips.",
      icon: MessageSquare,
      color: "from-teal-500 to-emerald-600",
      points: isHindi ? [
        "पीरियड दर्द, पीसीओएस, फर्टिलिटी और पोषण से जुड़े सवालों के जवाब।",
        "हिंदी और अंग्रेजी दोनों भाषाओं में पूर्ण संवाद क्षमता।",
        "डॉक्टर द्वारा सत्यापित चिकित्सा ज्ञानकोश से उत्तर।",
        "निजी और गोपनीय - किसी भी झिझक के बिना अपनी शंकाएं दूर करें।"
      ] : [
        "Answers queries on period cramps, PCOS, fertility diets, and hygiene.",
        "Fully bilingual support in English and Hindi.",
        "Grounded in verified gynecological and obstetric medical guidance.",
        "100% confidential and judgment-free conversation environment."
      ],
      ctaText: isHindi ? "एआई सखी से चैट करें" : "Chat with AI Companion",
      action: 'chat'
    },
    privacy: {
      title: isHindi ? "डेटा गोपनीयता व सुरक्षा" : "End-to-End Data Privacy",
      subtitle: isHindi ? "आपका स्वास्थ्य डेटा केवल आपका है - पूर्ण एन्क्रिप्शन व नियंत्रण" : "Bank-grade encryption ensures your intimate health metrics stay 100% private.",
      icon: Lock,
      color: "from-indigo-500 to-purple-700",
      points: isHindi ? [
        "हम कभी भी आपका व्यक्तिगत डेटा तीसरे पक्ष या विज्ञापनों को नहीं बेचते हैं।",
        "सुरक्षित एन्क्रिप्शन तकनीक (AES-256) से सुरक्षित डेटा संग्रह।",
        "जब चाहें अपना डेटा मिटाने या डाउनलोड करने की पूर्ण स्वतंत्रता।",
        "कोई अवांछित सूचनाएं नहीं - आपकी गोपनीयता हमारी सर्वोच्च प्राथमिकता है।"
      ] : [
        "Zero third-party data selling or ad targeting — your privacy is sacrosanct.",
        "AES-256 end-to-end cloud database encryption.",
        "Complete freedom to export or erase your profile logs anytime.",
        "Strict consent controls and optional anonymous usage modes."
      ],
      ctaText: isHindi ? "ट्रैकिंग शुरू करें" : "Start Secure Tracking",
      action: 'tracker'
    }
  };

  const feature = detailsMap[featureId] || detailsMap['tracking'];
  const Icon = feature.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-purple-100 transform transition-all animate-scaleUp">
        
        {/* Modal Header Banner */}
        <div className={`p-6 bg-gradient-to-r ${feature.color} text-white relative`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/20 hover:bg-black/30 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3">
            <Icon className="w-6 h-6 text-white" />
          </div>

          <h3 className="text-xl font-bold">{feature.title}</h3>
          <p className="text-xs text-white/90 mt-1 font-medium">{feature.subtitle}</p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 text-sm text-gray-700">
          <p className="font-semibold text-gray-900">
            {isHindi ? "मुख्य लाभ व विशेषताएं:" : "Key Benefits & Features:"}
          </p>

          <ul className="space-y-2.5">
            {feature.points.map((pt, idx) => (
              <li key={idx} className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{pt}</span>
              </li>
            ))}
          </ul>

          {/* Action Footer */}
          <div className="pt-4 border-t border-purple-100 flex items-center justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-full text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {isHindi ? "बंद करें" : "Close"}
            </button>

            <button
              onClick={() => {
                onClose();
                if (feature.action === 'tracker') onOpenTracker();
                else onOpenChat();
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold text-white shadow-md bg-gradient-to-r ${feature.color} hover:opacity-95 transition-opacity`}
            >
              {feature.ctaText}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
