import React, { useState, useEffect } from 'react';
import { X, Calendar, Sparkles, Check, Bookmark, HeartHandshake, ShieldCheck, Loader2 } from 'lucide-react';
import { Language, CycleData } from '../types';
import { translations } from '../data/translations';
import { FirebaseUser, saveCycleLogToFirestore, getCycleLogFromFirestore } from '../lib/firebase';

interface CycleTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currentUser: FirebaseUser | null;
}

export const CycleTrackerModal: React.FC<CycleTrackerModalProps> = ({
  isOpen,
  onClose,
  lang,
  currentUser,
}) => {
  const t = translations[lang].trackerModal;
  const isHindi = lang === 'hi';

  const [lastPeriodDate, setLastPeriodDate] = useState<string>(() => {
    const today = new Date();
    today.setDate(today.getDate() - 10);
    return today.toISOString().split('T')[0];
  });
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [periodLength, setPeriodLength] = useState<number>(5);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [savingFirebase, setSavingFirebase] = useState<boolean>(false);

  // Load saved data from localStorage and Firestore
  useEffect(() => {
    if (!isOpen) return;

    const loadData = async () => {
      // 1. Check local storage first
      const saved = localStorage.getItem('saha_cycle_data');
      if (saved) {
        try {
          const parsed: CycleData = JSON.parse(saved);
          if (parsed.lastPeriodDate) setLastPeriodDate(parsed.lastPeriodDate);
          if (parsed.cycleLength) setCycleLength(parsed.cycleLength);
          if (parsed.periodLength) setPeriodLength(parsed.periodLength);
          if (parsed.symptoms) setSelectedSymptoms(parsed.symptoms);
        } catch (e) {
          console.error('Error reading saved local cycle data', e);
        }
      }

      // 2. If logged in, fetch from Firestore
      if (currentUser) {
        try {
          const remoteData = await getCycleLogFromFirestore(currentUser.uid);
          if (remoteData) {
            if (remoteData.lastPeriodDate) setLastPeriodDate(remoteData.lastPeriodDate);
            if (remoteData.cycleLength) setCycleLength(remoteData.cycleLength);
            if (remoteData.periodLength) setPeriodLength(remoteData.periodLength);
            if (remoteData.symptoms) setSelectedSymptoms(remoteData.symptoms);
          }
        } catch (err) {
          console.error('Error loading cycle log from Firestore', err);
        }
      }
    };

    loadData();
  }, [isOpen, currentUser]);

  const symptomsList = isHindi ? [
    { id: 'cramps', label: 'मासिक धर्म ऐंठन (Cramps)' },
    { id: 'bloating', label: 'पेट फूलना (Bloating)' },
    { id: 'mood', label: 'मूड में बदलाव (Mood Swings)' },
    { id: 'fatigue', label: 'थकान (Fatigue)' },
    { id: 'headache', label: 'सिरदर्द (Headache)' },
    { id: 'acne', label: 'त्वचा के मुहासे (Acne)' },
  ] : [
    { id: 'cramps', label: 'Mild Cramps' },
    { id: 'bloating', label: 'Bloating' },
    { id: 'mood', label: 'Mood Swings' },
    { id: 'fatigue', label: 'Fatigue' },
    { id: 'headache', label: 'Headache' },
    { id: 'acne', label: 'Skin Breakouts' },
  ];

  const toggleSymptom = (id: string) => {
    if (selectedSymptoms.includes(id)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== id));
    } else {
      setSelectedSymptoms([...selectedSymptoms, id]);
    }
  };

  const calcResults = () => {
    if (!lastPeriodDate) return null;
    const start = new Date(lastPeriodDate);
    
    const nextPeriod = new Date(start);
    nextPeriod.setDate(nextPeriod.getDate() + Number(cycleLength));

    const ovulation = new Date(nextPeriod);
    ovulation.setDate(ovulation.getDate() - 14);

    const fertileStart = new Date(ovulation);
    fertileStart.setDate(fertileStart.getDate() - 5);

    const fertileEnd = new Date(ovulation);
    fertileEnd.setDate(fertileEnd.getDate() + 1);

    const formatDate = (d: Date) => {
      return d.toLocaleDateString(isHindi ? 'hi-IN' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    };

    return {
      nextPeriodStr: formatDate(nextPeriod),
      ovulationStr: formatDate(ovulation),
      fertileRangeStr: `${formatDate(fertileStart)} - ${formatDate(fertileEnd)}`,
    };
  };

  const results = calcResults();

  const handleSave = async () => {
    const dataToSave: CycleData = {
      lastPeriodDate,
      cycleLength,
      periodLength,
      symptoms: selectedSymptoms,
      mood: 'Normal',
    };
    localStorage.setItem('saha_cycle_data', JSON.stringify(dataToSave));

    if (currentUser) {
      setSavingFirebase(true);
      try {
        await saveCycleLogToFirestore(currentUser.uid, {
          lastPeriodDate,
          cycleLength,
          periodLength,
          symptoms: selectedSymptoms,
          mood: 'Normal',
        });
      } catch (err) {
        console.error('Failed to sync cycle log to Firestore', err);
      } finally {
        setSavingFirebase(false);
      }
    }

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-purple-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-pink-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Doctor Approved Calculator</span>
          </div>

          <h3 className="text-2xl font-black">{t.title}</h3>
          <p className="text-xs text-purple-200 mt-1">{t.subtitle}</p>

          {currentUser && (
            <div className="inline-flex items-center space-x-1.5 text-[11px] bg-emerald-500/20 text-emerald-200 px-3 py-1 rounded-full border border-emerald-400/30 mt-3 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>Synced with your Firebase account ({currentUser.email})</span>
            </div>
          )}
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-gray-800">
          
          {/* Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Last Period Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 block">
                {t.lastPeriodLabel}
              </label>
              <input
                type="date"
                value={lastPeriodDate}
                onChange={(e) => setLastPeriodDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600 text-sm font-medium"
              />
            </div>

            {/* Cycle Length */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 block">
                {t.cycleLengthLabel}
              </label>
              <select
                value={cycleLength}
                onChange={(e) => setCycleLength(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600 text-sm font-medium"
              >
                {[...Array(25)].map((_, i) => {
                  const val = 21 + i;
                  return (
                    <option key={val} value={val}>
                      {val} {isHindi ? 'दिन' : 'days'} {val === 28 ? '(Average)' : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Period Duration */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 block">
                {t.periodLengthLabel}
              </label>
              <select
                value={periodLength}
                onChange={(e) => setPeriodLength(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600 text-sm font-medium"
              >
                {[3, 4, 5, 6, 7, 8, 9, 10].map((val) => (
                  <option key={val} value={val}>
                    {val} {isHindi ? 'दिन' : 'days'}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Results Output Cards */}
          {results && (
            <div className="bg-purple-50/80 rounded-2xl p-5 border border-purple-200 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-purple-900 flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-purple-600" />
                <span>{t.resultHeading}</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* Next Period */}
                <div className="bg-white rounded-xl p-3.5 border border-purple-100 shadow-xs">
                  <p className="text-[11px] font-semibold text-gray-500">{t.nextPeriod}</p>
                  <p className="text-base font-extrabold text-purple-900 mt-1">{results.nextPeriodStr}</p>
                </div>

                {/* Ovulation Date */}
                <div className="bg-white rounded-xl p-3.5 border border-pink-100 shadow-xs">
                  <p className="text-[11px] font-semibold text-pink-600">{t.ovulationDate}</p>
                  <p className="text-base font-extrabold text-pink-900 mt-1">{results.ovulationStr}</p>
                </div>

                {/* Fertile Window */}
                <div className="bg-white rounded-xl p-3.5 border border-teal-100 shadow-xs">
                  <p className="text-[11px] font-semibold text-teal-600">{t.fertileWindow}</p>
                  <p className="text-xs font-extrabold text-teal-900 mt-1 leading-tight">{results.fertileRangeStr}</p>
                </div>

              </div>

              {/* Cycle Advice */}
              <div className="p-3 bg-white rounded-xl border border-purple-100 text-xs text-gray-700 leading-relaxed flex items-start space-x-2">
                <HeartHandshake className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <span>
                  {isHindi
                    ? "डॉक्टर की सलाह: ओव्यूलेशन के 5 दिन पहले और ओव्यूलेशन वाले दिन गर्भधारण की संभावना सर्वाधिक होती है। पर्याप्त पानी पिएं और संतुलित आहार लें।"
                    : "Doctor's Advice: The 5 days leading up to ovulation plus ovulation day offer peak fertility windows. Maintain hydration, light exercise, and balanced GI diets during this phase."}
                </span>
              </div>
            </div>
          )}

          {/* Symptom Logger */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 block">
              {t.logSymptoms}
            </label>
            <div className="flex flex-wrap gap-2">
              {symptomsList.map((sym) => {
                const active = selectedSymptoms.includes(sym.id);
                return (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => toggleSymptom(sym.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-purple-700 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-700 hover:bg-purple-50'
                    }`}
                  >
                    {active && '✓ '} {sym.label}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Action Footer */}
        <div className="p-5 bg-gray-50 border-t border-purple-100 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-xs font-semibold text-gray-600 hover:text-gray-900"
          >
            {isHindi ? 'बंद करें' : 'Close'}
          </button>

          <button
            onClick={handleSave}
            disabled={savingFirebase}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-purple-600 to-purple-800 text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all"
          >
            {savingFirebase ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isSaved ? (
              <Check className="w-4 h-4" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
            <span>
              {isSaved
                ? (isHindi ? 'सहेजा गया!' : 'Saved to Log & Firebase!')
                : t.saveData}
            </span>
          </button>
        </div>

      </div>
    </div>
  );
};
