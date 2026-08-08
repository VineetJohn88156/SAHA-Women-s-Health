import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Loader2, History, PlusCircle } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { FirebaseUser, saveAssessmentToFirestore, getUserAssessmentsFromFirestore } from '../lib/firebase';

interface HealthQuizProps {
  lang: Language;
  onOpenTracker: () => void;
  onOpenChat: () => void;
  onOpenAppointment: () => void;
  currentUser: FirebaseUser | null;
  onRequireLogin: (reason: string) => void;
}

export const HealthQuiz: React.FC<HealthQuizProps> = ({
  lang,
  onOpenTracker,
  onOpenChat,
  onOpenAppointment,
  currentUser,
  onRequireLogin,
}) => {
  const isHindi = lang === 'hi';
  const t = translations[lang].quiz;

  const [step, setStep] = useState(1);
  const [q1, setQ1] = useState<string>('');
  const [q2, setQ2] = useState<string>('');
  const [q3, setQ3] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [viewHistory, setViewHistory] = useState(false);
  const [pastAssessments, setPastAssessments] = useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    if (viewHistory && currentUser) {
      fetchPastAssessments();
    }
  }, [viewHistory, currentUser]);

  const fetchPastAssessments = async () => {
    if (!currentUser) return;
    setLoadingHistory(true);
    try {
      const records = await getUserAssessmentsFromFirestore(currentUser.uid);
      setPastAssessments(records);
    } catch (err) {
      console.error('Error fetching assessments:', err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleFinishQuiz = async (finalQ3: string) => {
    setQ3(finalQ3);
    setSubmitted(true);

    if (!currentUser) {
      return;
    }

    // Save to Firestore if logged in
    await saveResultToFirebase(q1, q2, finalQ3);
  };

  const saveResultToFirebase = async (regularity: string, goal: string, symptom: string) => {
    if (!currentUser) return;
    setSaving(true);
    try {
      const summaryText =
        regularity === 'irregular' || regularity === 'pcos'
          ? 'Hormonal / Irregularity pattern detected. Regular tracking & specialist consultation advised.'
          : 'Healthy cycle baseline detected. Keep monitoring fertility window.';

      await saveAssessmentToFirestore({
        userId: currentUser.uid,
        userEmail: currentUser.email || '',
        userName: currentUser.displayName || 'Member',
        cycleRegularity: regularity,
        goal,
        topSymptom: symptom,
        resultSummary: summaryText,
      });

      setSavedSuccess(true);
    } catch (err) {
      console.error('Failed to save assessment to Firestore:', err);
    } finally {
      setSaving(false);
    }
  };

  const resetQuiz = () => {
    setStep(1);
    setQ1('');
    setQ2('');
    setQ3('');
    setSubmitted(false);
    setSavedSuccess(false);
    setViewHistory(false);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ec4899_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <span className="inline-flex items-center space-x-1.5 bg-pink-500/20 text-pink-300 text-xs font-bold px-3.5 py-1 rounded-full border border-pink-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.title}</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              {isHindi ? '2 मिनट में अपनी साइकिल और हार्मोनल स्वास्थ्य को समझें' : 'Understand Your Hormonal Health in 2 Minutes'}
            </h3>
            <p className="text-xs sm:text-sm text-purple-200">
              {t.subtitle}
            </p>

            {/* Toggle History if Logged In */}
            {currentUser && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={() => setViewHistory(!viewHistory)}
                  className="inline-flex items-center space-x-1.5 text-xs bg-white/15 hover:bg-white/25 text-pink-200 px-4 py-1.5 rounded-full border border-white/20 font-semibold transition-all"
                >
                  {viewHistory ? (
                    <>
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>{isHindi ? 'नया परीक्षण लें' : 'Take New Assessment'}</span>
                    </>
                  ) : (
                    <>
                      <History className="w-3.5 h-3.5" />
                      <span>{isHindi ? 'मेरा पिछला मूल्यांकन इतिहास' : 'View Saved Health Reports'}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* VIEW HISTORY */}
          {viewHistory && currentUser ? (
            <div className="space-y-4 max-w-xl mx-auto">
              <h4 className="font-bold text-sm text-pink-200 text-center">
                {isHindi ? 'आपके फ़ायरबेस में सहेजी गई स्वास्थ्य रिपोर्ट' : 'Your Reports Saved in Firebase'}
              </h4>

              {loadingHistory ? (
                <div className="py-8 text-center text-purple-200 flex justify-center items-center space-x-2">
                  <Loader2 className="w-5 h-5 animate-spin text-pink-400" />
                  <span>Loading from Firestore...</span>
                </div>
              ) : pastAssessments.length === 0 ? (
                <div className="p-6 text-center text-purple-200 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                  <p className="font-bold">{isHindi ? 'कोई सहेजी गई रिपोर्ट नहीं मिली' : 'No saved health reports found'}</p>
                  <p className="text-xs text-purple-300">
                    {isHindi ? 'अपनी रिपोर्ट सहेजने के लिए अभी एआई मूल्यांकन पूरा करें।' : 'Complete the 3-step quiz to generate and save your report.'}
                  </p>
                  <button
                    onClick={() => setViewHistory(false)}
                    className="mt-2 text-pink-300 font-bold underline text-xs"
                  >
                    {isHindi ? 'मूल्यांकन शुरू करें' : 'Start Assessment'}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {pastAssessments.map((item) => (
                    <div key={item.id} className="p-4 bg-white/10 rounded-2xl border border-white/15 text-xs space-y-2">
                      <div className="flex justify-between items-center text-[10px] text-pink-300 font-mono">
                        <span>📅 {new Date(item.createdAt).toLocaleDateString()}</span>
                        <span className="bg-pink-500/30 text-pink-200 px-2 py-0.5 rounded-full border border-pink-400/30">
                          {item.goal || 'Health Check'}
                        </span>
                      </div>
                      <p className="font-bold text-white text-sm">Regularity: {item.cycleRegularity}</p>
                      <p className="text-purple-200">Top Symptom: {item.topSymptom}</p>
                      <p className="text-pink-100 italic pt-1 border-t border-white/10">"{item.resultSummary}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : !submitted ? (
            <div className="space-y-6 max-w-xl mx-auto">
              
              {/* Progress Bar */}
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-pink-400 to-teal-400 h-full transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>

              {/* Step 1 */}
              {step === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <p className="text-sm font-bold text-pink-200">
                    {isHindi ? '1. आपका पीरियड चक्र कैसा रहता है?' : '1. How regular is your menstrual cycle?'}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      { id: 'regular', label: isHindi ? 'नियमित (21 - 35 दिन)' : 'Very Regular (21 - 35 days)' },
                      { id: 'irregular', label: isHindi ? 'अनियमित (2-3 महीने में एक बार)' : 'Irregular (Delayed by weeks)' },
                      { id: 'painful', label: isHindi ? 'अत्यधिक दर्दनाक (Severe Pain)' : 'Heavy Flow / Severe Cramps' },
                      { id: 'pcos', label: isHindi ? 'PCOS / PCOD का संदेह' : 'PCOS / PCOD Diagnosed' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setQ1(opt.id);
                          setStep(2);
                        }}
                        className={`p-3.5 rounded-2xl border text-left font-semibold transition-all ${
                          q1 === opt.id
                            ? 'bg-pink-500 text-white border-pink-400 shadow-md'
                            : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="space-y-4 animate-fadeIn">
                  <p className="text-sm font-bold text-pink-200">
                    {isHindi ? '2. आपका प्राथमिक स्वास्थ्य लक्ष्य क्या है?' : '2. What is your primary wellness goal?'}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      { id: 'track', label: isHindi ? 'पीरियड्स व ओव्यूलेशन ट्रैक करना' : 'Track Cycle & Ovulation' },
                      { id: 'fertility', label: isHindi ? 'गर्भधारण की योजना (Family Planning)' : 'Family Planning / Fertility' },
                      { id: 'pcos_care', label: isHindi ? 'PCOS व वजन प्रबंधन' : 'Manage PCOS / Weight Shifts' },
                      { id: 'general', label: isHindi ? 'सामान्य महिला स्वास्थ्य सलाह' : 'General Health Guidance' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setQ2(opt.id);
                          setStep(3);
                        }}
                        className={`p-3.5 rounded-2xl border text-left font-semibold transition-all ${
                          q2 === opt.id
                            ? 'bg-pink-500 text-white border-pink-400 shadow-md'
                            : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <p className="text-sm font-bold text-pink-200">
                    {isHindi ? '3. क्या आपको हाल ही में कोई अन्य लक्षण महसूस हुआ है?' : '3. What top symptom do you experience most?'}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      { id: 'mood', label: isHindi ? 'मूड स्विंग्स व थकान' : 'Mood Swings & Fatigue' },
                      { id: 'weight', label: isHindi ? 'वजन बढ़ना / बाल झड़ना' : 'Weight Gain or Hair Thinning' },
                      { id: 'acne', label: isHindi ? 'त्वचा पर मुहासे' : 'Hormonal Skin Acne' },
                      { id: 'none', label: isHindi ? 'कोई विशेष नहीं' : 'No Major Symptoms' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleFinishQuiz(opt.id)}
                        className={`p-3.5 rounded-2xl border text-left font-semibold transition-all ${
                          q3 === opt.id
                            ? 'bg-pink-500 text-white border-pink-400 shadow-md'
                            : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="text-center space-y-6 max-w-xl mx-auto animate-scaleUp">
              <div className="w-16 h-16 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/40 mx-auto flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-bold">
                  {isHindi ? 'आपका स्वास्थ्य विश्लेषण तैयार है!' : 'Your Personal Assessment Result'}
                </h4>
                <p className="text-xs text-purple-200 leading-relaxed">
                  {q1 === 'irregular' || q1 === 'pcos'
                    ? (isHindi
                        ? 'आपके लक्षणों से संकेत मिलता है कि नियमित साइकल ट्रैकिंग और डॉक्टर परामर्श से आपको बहुत लाभ होगा। साहा एआई और डॉ. पायल रघुवंशी से सलाह लें।'
                        : 'Your responses suggest tracking your cycle phases closely and considering a doctor consultation regarding PCOS/hormonal balance.')
                    : (isHindi
                        ? 'आपका स्वास्थ्य ट्रैक पर दिखता है! सटीक ओव्यूलेशन पूर्वानुमानों के लिए साहा कैलकुलेटर का उपयोग जारी रखें।'
                        : 'Your cycle indicators look healthy! Continue monitoring fertile windows with Saha Smart Predictions.')}
                </p>
              </div>

              {/* Saved to Firebase Status */}
              {currentUser ? (
                <div className="p-3 bg-emerald-500/20 border border-emerald-400/40 rounded-2xl text-xs text-emerald-200 flex items-center justify-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  <span>
                    {saving
                      ? (isHindi ? 'फ़ायरबेस में सहेजा जा रहा है...' : 'Saving response to Firebase Firestore...')
                      : (isHindi ? 'रिपोर्ट आपके साहा फ़ायरबेस खाते में सुरक्षित सहेजी गई!' : 'Health report saved securely to your Firebase account!')}
                  </span>
                </div>
              ) : (
                <div className="p-3.5 bg-amber-500/20 border border-amber-400/40 rounded-2xl text-xs text-amber-200 flex flex-col items-center space-y-2">
                  <span>
                    {isHindi
                      ? 'अपनी स्वास्थ्य रिपोर्ट को सुरक्षित रखने के लिए साइन इन या साइन अप करें।'
                      : 'Sign in or Sign up to save this health assessment to your permanent profile.'}
                  </span>
                  <button
                    onClick={() => {
                      onRequireLogin(
                        isHindi
                          ? 'अपनी स्वास्थ्य रिपोर्ट को सहेजने के लिए लॉगिन करें'
                          : 'Sign In or Sign Up to save your health assessment'
                      );
                    }}
                    className="bg-pink-500 hover:bg-pink-600 text-white font-bold px-4 py-1.5 rounded-xl text-xs transition-colors"
                  >
                    {isHindi ? 'साइन इन / साइन अप करें' : 'Sign In / Sign Up Now'}
                  </button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={onOpenAppointment}
                  className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold px-6 py-3 rounded-full shadow-md"
                >
                  {isHindi ? 'डॉक्टर से परामर्श लें' : 'Consult Specialist Doctor'}
                </button>

                <button
                  onClick={onOpenTracker}
                  className="w-full sm:w-auto bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold px-6 py-3 rounded-full shadow-md"
                >
                  {isHindi ? 'साइकल ट्रैकर खोलें' : 'Open Cycle Tracker'}
                </button>

                <button
                  onClick={resetQuiz}
                  className="text-xs text-purple-300 underline font-medium hover:text-white"
                >
                  {isHindi ? 'पुनः परीक्षा लें' : 'Retake Test'}
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
