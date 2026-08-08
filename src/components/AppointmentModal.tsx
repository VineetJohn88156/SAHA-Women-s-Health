import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Mail, Phone, CheckCircle2, ShieldCheck, Loader2, ListOrdered, PlusCircle } from 'lucide-react';
import { Language, Doctor } from '../types';
import { doctorsData } from '../data/doctors';
import { translations } from '../data/translations';
import { FirebaseUser, saveAppointmentToFirestore, getUserAppointmentsFromFirestore } from '../lib/firebase';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDoctor: Doctor | null;
  lang: Language;
  currentUser: FirebaseUser | null;
  onRequireLogin: (reason: string) => void;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  selectedDoctor,
  lang,
  currentUser,
  onRequireLogin,
}) => {
  const t = translations[lang].appointmentModal;
  const isHindi = lang === 'hi';

  const doctor = selectedDoctor || doctorsData[0]; // Default doctor

  const [viewTab, setViewTab] = useState<'book' | 'history'>('book');
  const [patientName, setPatientName] = useState(currentUser?.displayName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => {
    const tm = new Date();
    tm.setDate(tm.getDate() + 2);
    return tm.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('10:00 AM - 11:00 AM');
  const [consultType, setConsultType] = useState<'online' | 'in_person'>('online');
  const [topic, setTopic] = useState('');

  const [saving, setSaving] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [pastBookings, setPastBookings] = useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    if (currentUser) {
      if (currentUser.displayName && !patientName) setPatientName(currentUser.displayName);
      if (currentUser.email && !email) setEmail(currentUser.email);
    }
  }, [currentUser]);

  useEffect(() => {
    if (isOpen && currentUser && viewTab === 'history') {
      fetchHistory();
    }
  }, [isOpen, currentUser, viewTab]);

  const fetchHistory = async () => {
    if (!currentUser) return;
    setLoadingHistory(true);
    try {
      const records = await getUserAppointmentsFromFirestore(currentUser.uid);
      setPastBookings(records);
    } catch (err) {
      console.error('Error fetching appointments:', err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      onRequireLogin(
        isHindi
          ? 'डॉक्टर से परामर्श बुक करने से पहले साइन इन या साइन अप करें'
          : 'Please Sign In or Sign Up to book a doctor consultation'
      );
      return;
    }

    setSaving(true);
    const refCode = 'SAHA-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(refCode);

    try {
      await saveAppointmentToFirestore({
        userId: currentUser.uid,
        userEmail: currentUser.email || email,
        userName: patientName,
        userPhone: phone,
        doctorId: doctor.id,
        doctorName: doctor.name,
        doctorCredentials: doctor.credentials,
        doctorImage: doctor.image,
        date,
        timeSlot,
        consultType,
        topic,
        bookingRef: refCode,
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error('Failed to save appointment to Firestore:', err);
      alert('Failed to save appointment. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-purple-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <h3 className="text-xl font-bold">{t.title}</h3>
          <p className="text-xs text-purple-200 mt-1">{t.subtitle}</p>

          {/* Tab Selector */}
          {currentUser && (
            <div className="flex bg-white/15 p-1 rounded-xl text-xs font-bold mt-4 space-x-1">
              <button
                onClick={() => setViewTab('book')}
                className={`flex-1 py-1.5 rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
                  viewTab === 'book' ? 'bg-white text-purple-900 shadow-sm' : 'text-purple-100 hover:text-white'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>{isHindi ? 'नया अपॉइंटमेंट' : 'Book Appointment'}</span>
              </button>
              <button
                onClick={() => setViewTab('history')}
                className={`flex-1 py-1.5 rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
                  viewTab === 'history' ? 'bg-white text-purple-900 shadow-sm' : 'text-purple-100 hover:text-white'
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" />
                <span>{isHindi ? 'मेरे बुकिंग इतिहास' : 'My Consultations'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-gray-800 text-xs font-medium">
          
          {/* Unauthenticated Guard Banner */}
          {!currentUser && (
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-2xl flex flex-col items-center text-center space-y-2">
              <span className="text-2xl">🔐</span>
              <p className="font-bold text-purple-900 text-sm">
                {isHindi ? 'अपॉइंटमेंट बुकिंग के लिए लॉगिन आवश्यक है' : 'Sign In Required to Book Consultation'}
              </p>
              <p className="text-xs text-purple-700">
                {isHindi
                  ? 'कृपया डॉक्टर परामर्श बुक करने और अपनी रिपोर्ट सुरक्षित करने के लिए लॉगिन करें।'
                  : 'Please sign in or create a free Saha account to store your bookings securely.'}
              </p>
              <button
                onClick={() =>
                  onRequireLogin(
                    isHindi
                      ? 'डॉक्टर से परामर्श बुक करने से पहले साइन इन या साइन अप करें'
                      : 'Please Sign In or Sign Up to book a doctor consultation'
                  )
                }
                className="mt-2 bg-purple-700 hover:bg-purple-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-md transition-all"
              >
                {isHindi ? 'साइन इन / साइन अप करें' : 'Sign In / Sign Up Now'}
              </button>
            </div>
          )}

          {/* VIEW TAB: HISTORY */}
          {currentUser && viewTab === 'history' && (
            <div className="space-y-4">
              <h4 className="font-bold text-sm text-gray-900">
                {isHindi ? 'आपकी बुक की गई सलाह' : 'Your Booked Consultations'}
              </h4>

              {loadingHistory ? (
                <div className="py-8 text-center text-gray-500 flex justify-center items-center space-x-2">
                  <Loader2 className="w-5 h-5 animate-spin text-purple-600" />
                  <span>Loading from Firebase...</span>
                </div>
              ) : pastBookings.length === 0 ? (
                <div className="p-6 text-center text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200 space-y-1">
                  <p className="font-bold text-gray-700">{isHindi ? 'कोई अपॉइंटमेंट नहीं मिला' : 'No consultations found'}</p>
                  <p className="text-[11px] text-gray-400">
                    {isHindi ? 'आपने अभी तक कोई डॉक्टर परामर्श बुक नहीं किया है।' : 'You have not booked any consultations yet.'}
                  </p>
                  <button
                    onClick={() => setViewTab('book')}
                    className="mt-3 text-purple-700 font-bold underline text-xs"
                  >
                    {isHindi ? 'अभी बुक करें' : 'Book One Now'}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {pastBookings.map((b) => (
                    <div key={b.id} className="p-4 bg-purple-50/60 rounded-2xl border border-purple-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded text-[11px]">
                          {b.bookingRef || 'SAHA-BOOKING'}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                          {b.status || 'Confirmed'}
                        </span>
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-gray-900 text-sm">{b.doctorName}</p>
                        <p className="text-gray-600">📅 {b.date} • ⏰ {b.timeSlot}</p>
                        <p className="text-gray-600">💻 Mode: {b.consultType === 'online' ? 'Online Video' : 'In-Person Clinic'}</p>
                        {b.topic && <p className="text-gray-500 italic mt-1">"Topic: {b.topic}"</p>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* VIEW TAB: BOOK (And User Logged In or viewing form) */}
          {currentUser && viewTab === 'book' && (
            <>
              {isSubmitted ? (
                <div className="py-6 text-center space-y-4 animate-scaleUp">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xl font-bold text-gray-900">
                      {isHindi ? 'परामर्श बुक हो गया है!' : 'Consultation Saved & Confirmed!'}
                    </h4>
                    <p className="text-xs text-gray-600">
                      {isHindi ? 'आपका अपॉइंटमेंट फ़ायरबेस में सुरक्षित सहेजा गया है।' : 'Your booking has been saved securely to Firebase.'}
                    </p>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200 text-left space-y-2 text-xs">
                    <p><span className="font-bold text-gray-700">Booking Ref:</span> <span className="font-mono font-bold text-purple-700">{bookingRef}</span></p>
                    <p><span className="font-bold text-gray-700">Doctor:</span> {doctor.name}</p>
                    <p><span className="font-bold text-gray-700">Date & Time:</span> {date} at {timeSlot}</p>
                    <p><span className="font-bold text-gray-700">Mode:</span> {consultType === 'online' ? t.online : t.inPerson}</p>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setViewTab('history');
                    }}
                    className="w-full bg-purple-700 text-white font-bold py-3 rounded-xl shadow-md hover:bg-purple-800 transition-colors"
                  >
                    {isHindi ? 'मेरी बुकिंग्स देखें' : 'View My Consultations'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Doctor Card Banner */}
                  <div className="p-3 bg-purple-50 rounded-2xl border border-purple-100 flex items-center space-x-3">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-12 h-12 rounded-xl object-cover shadow-xs"
                    />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-purple-600">{t.selectDoctor}</p>
                      <p className="font-bold text-gray-900 text-sm">{doctor.name}</p>
                      <p className="text-[10px] text-gray-500">{doctor.credentials}</p>
                    </div>
                  </div>

                  {/* Patient Name */}
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t.patientName}</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-gray-700 block">{t.email}</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="priya@example.com"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-gray-700 block">{t.phone}</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-gray-700 block">{t.date}</label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-gray-700 block">{t.timeSlot}</label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                      >
                        <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                        <option value="12:00 PM - 01:00 PM">12:00 PM - 01:00 PM</option>
                        <option value="03:00 PM - 04:00 PM">03:00 PM - 04:00 PM</option>
                        <option value="06:00 PM - 07:00 PM">06:00 PM - 07:00 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Mode */}
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t.type}</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setConsultType('online')}
                        className={`py-2 px-3 rounded-xl border font-bold text-xs transition-all ${
                          consultType === 'online'
                            ? 'bg-purple-700 text-white border-purple-700 shadow-xs'
                            : 'bg-white text-gray-700 border-gray-200'
                        }`}
                      >
                        💻 {t.online}
                      </button>

                      <button
                        type="button"
                        onClick={() => setConsultType('in_person')}
                        className={`py-2 px-3 rounded-xl border font-bold text-xs transition-all ${
                          consultType === 'in_person'
                            ? 'bg-purple-700 text-white border-purple-700 shadow-xs'
                            : 'bg-white text-gray-700 border-gray-200'
                        }`}
                      >
                        🏥 {t.inPerson}
                      </button>
                    </div>
                  </div>

                  {/* Topic / Reason */}
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t.topic}</label>
                    <textarea
                      rows={2}
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder={isHindi ? 'उदा: पीसीओएस, फर्टिलिटी परामर्श, चक्र नियमन...' : 'e.g., PCOS guidance, IVF consultation, irregular cycle advice...'}
                      className="w-full px-3 py-2 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-gradient-to-r from-purple-600 via-purple-700 to-purple-900 text-white font-bold py-3.5 rounded-full shadow-md hover:shadow-lg disabled:opacity-60 transition-all flex items-center justify-center space-x-2"
                  >
                    {saving && <Loader2 className="w-4 h-4 animate-spin text-white" />}
                    <span>{saving ? (isHindi ? 'सहेजा जा रहा है...' : 'Saving Booking...') : t.submit}</span>
                  </button>

                </form>
              )}
            </>
          )}

        </div>

      </div>
    </div>
  );
};
