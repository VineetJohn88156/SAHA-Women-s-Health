import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  Calendar,
  FileText,
  PlusCircle,
  Search,
  RefreshCw,
  Trash2,
  CheckCircle2,
  Clock,
  User,
  Mail,
  Phone,
  Loader2,
  Lock,
  LogOut,
  SlidersHorizontal,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { Language } from '../types';
import { doctorsData } from '../data/doctors';
import {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  FirebaseUser,
  getAllAppointmentsFromFirestore,
  getAllAssessmentsFromFirestore,
  updateAppointmentStatusInFirestore,
  deleteAppointmentFromFirestore,
  deleteAssessmentFromFirestore,
  saveAppointmentToFirestore
} from '../lib/firebase';

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currentUser: FirebaseUser | null;
}

const ADMIN_EMAIL = 'vineetjohn88156@gmail.com';
const ADMIN_PASS = '123456';

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({
  isOpen,
  onClose,
  lang,
  currentUser,
}) => {
  const isHindi = lang === 'hi';
  const isAdmin = currentUser?.email === ADMIN_EMAIL;

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard state
  const [activeTab, setActiveTab] = useState<'bookings' | 'assessments' | 'add_booking'>('bookings');
  const [appointments, setAppointments] = useState<any[]>([]);
  const [assessments, setAssessments] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Add Booking state
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctorsData[0].id);
  const [date, setDate] = useState(() => {
    const tm = new Date();
    tm.setDate(tm.getDate() + 1);
    return tm.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('10:00 AM - 11:00 AM');
  const [consultType, setConsultType] = useState<'online' | 'in_person'>('online');
  const [topic, setTopic] = useState('');
  const [addingBooking, setAddingBooking] = useState(false);
  const [addSuccessMsg, setAddSuccessMsg] = useState('');

  // Load Data on Open or Admin Auth
  useEffect(() => {
    if (isOpen && isAdmin) {
      loadAdminData();
    }
  }, [isOpen, isAdmin]);

  const loadAdminData = async () => {
    setLoadingData(true);
    try {
      const [appData, assData] = await Promise.all([
        getAllAppointmentsFromFirestore(),
        getAllAssessmentsFromFirestore(),
      ]);
      setAppointments(appData);
      setAssessments(assData);
    } catch (err) {
      console.error('Error loading admin data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      // Attempt Sign In
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err: any) {
      console.log('SignIn failed, trying to register admin if missing...', err.code);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        try {
          // If admin account doesn't exist yet, create it
          await createUserWithEmailAndPassword(auth, email.trim(), password);
        } catch (regErr: any) {
          console.error('Admin reg error:', regErr);
          setLoginError('Invalid administrator credentials.');
        }
      } else {
        setLoginError('Authentication failed. Check admin email and password.');
      }
    } finally {
      setLoginLoading(false);
    }
  };

  const handleStatusChange = async (appointmentId: string, newStatus: string) => {
    try {
      await updateAppointmentStatusInFirestore(appointmentId, newStatus);
      setAppointments((prev) =>
        prev.map((item) => (item.id === appointmentId ? { ...item, status: newStatus } : item))
      );
    } catch (err) {
      console.error('Failed to update status', err);
      alert('Error updating status');
    }
  };

  const handleDeleteAppointment = async (appointmentId: string) => {
    if (!confirm('Are you sure you want to delete this appointment record?')) return;
    try {
      await deleteAppointmentFromFirestore(appointmentId);
      setAppointments((prev) => prev.filter((a) => a.id !== appointmentId));
    } catch (err) {
      console.error('Failed to delete appointment', err);
      alert('Error deleting appointment');
    }
  };

  const handleDeleteAssessment = async (assessmentId: string) => {
    if (!confirm('Are you sure you want to delete this health report?')) return;
    try {
      await deleteAssessmentFromFirestore(assessmentId);
      setAssessments((prev) => prev.filter((a) => a.id !== assessmentId));
    } catch (err) {
      console.error('Failed to delete assessment', err);
      alert('Error deleting assessment');
    }
  };

  const handleCreateAdminBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingBooking(true);
    setAddSuccessMsg('');

    const targetDoctor = doctorsData.find((d) => d.id === selectedDoctorId) || doctorsData[0];
    const refCode = 'SAHA-ADM-' + Math.floor(100000 + Math.random() * 900000);

    try {
      await saveAppointmentToFirestore({
        userId: currentUser?.uid || 'admin_manual',
        userEmail: patientEmail,
        userName: patientName,
        userPhone: patientPhone,
        doctorId: targetDoctor.id,
        doctorName: targetDoctor.name,
        doctorCredentials: targetDoctor.credentials,
        doctorImage: targetDoctor.image,
        date,
        timeSlot,
        consultType,
        topic: topic || 'Booked via Admin Portal',
        bookingRef: refCode,
      });

      setAddSuccessMsg(`Booking created successfully! Reference: ${refCode}`);
      setPatientName('');
      setPatientEmail('');
      setPatientPhone('');
      setTopic('');

      // Refresh list
      loadAdminData();
      setTimeout(() => {
        setAddSuccessMsg('');
        setActiveTab('bookings');
      }, 1500);
    } catch (err) {
      console.error('Error creating admin booking:', err);
      alert('Failed to create booking.');
    } finally {
      setAddingBooking(false);
    }
  };

  // Filtered Appointments
  const filteredAppointments = appointments.filter((app) => {
    const matchesQuery =
      (app.userName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.userEmail || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.doctorName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.bookingRef || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || (app.status || 'confirmed').toLowerCase() === statusFilter.toLowerCase();

    return matchesQuery && matchesStatus;
  });

  // Filtered Assessments
  const filteredAssessments = assessments.filter((ass) => {
    return (
      (ass.userName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (ass.userEmail || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (ass.cycleRegularity || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (ass.goal || '').toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden border border-purple-200 flex flex-col h-[92vh]">
        
        {/* Top Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-600/50 border border-purple-400/40 flex items-center justify-center text-xl shadow-inner">
              👑
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-black">Saha Admin Portal</h3>
                <span className="bg-amber-400 text-purple-950 font-extrabold text-[10px] uppercase px-2 py-0.5 rounded-full">
                  Doctor & Records Management
                </span>
              </div>
              <p className="text-xs text-purple-200 mt-0.5">
                {isAdmin
                  ? `Logged in as Admin (${currentUser?.email})`
                  : 'Authenticated Administrator Access Required'}
              </p>
            </div>
          </div>
        </div>

        {/* BODY AREA */}
        {!isAdmin ? (
          /* UNAUTHENTICATED ADMIN LOGIN FORM */
          <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center bg-purple-50/50">
            <div className="bg-white p-8 rounded-3xl border border-purple-100 shadow-xl max-w-md w-full space-y-6">
              
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-full bg-purple-100 text-purple-800 mx-auto flex items-center justify-center">
                  <Lock className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-gray-900">Admin Authentication</h4>
                <p className="text-xs text-gray-500">
                  Please login with admin credentials to manage bookings and view health assessment reports.
                </p>
              </div>

              {loginError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleAdminLogin} className="space-y-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-gray-700 block">Admin Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 block">Admin Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold py-3.5 rounded-xl text-xs shadow-md transition-all flex items-center justify-center space-x-2"
                >
                  {loginLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{loginLoading ? 'Authenticating...' : 'Sign In as Administrator'}</span>
                </button>
              </form>

            </div>
          </div>
        ) : (
          /* AUTHENTICATED ADMIN DASHBOARD */
          <div className="flex-1 overflow-hidden flex flex-col bg-gray-50/70">
            
            {/* Control Bar: Tabs & Metrics */}
            <div className="p-4 sm:p-5 bg-white border-b border-purple-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 flex-shrink-0">
              
              {/* Tabs */}
              <div className="flex bg-purple-50 p-1 rounded-2xl text-xs font-bold space-x-1">
                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition-all ${
                    activeTab === 'bookings'
                      ? 'bg-purple-800 text-white shadow-sm'
                      : 'text-purple-800 hover:bg-purple-100/60'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Consultations ({appointments.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('assessments')}
                  className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition-all ${
                    activeTab === 'assessments'
                      ? 'bg-purple-800 text-white shadow-sm'
                      : 'text-purple-800 hover:bg-purple-100/60'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Health Reports ({assessments.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('add_booking')}
                  className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition-all ${
                    activeTab === 'add_booking'
                      ? 'bg-purple-800 text-white shadow-sm'
                      : 'text-purple-800 hover:bg-purple-100/60'
                  }`}
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>+ Add Booking</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 justify-end">
                <button
                  onClick={loadAdminData}
                  disabled={loadingData}
                  className="px-3.5 py-2 bg-purple-100 hover:bg-purple-200 text-purple-900 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>

                <button
                  onClick={() => signOut(auth)}
                  className="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out Admin</span>
                </button>
              </div>

            </div>

            {/* TAB CONTENT CONTAINER */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              
              {/* TAB 1: CONSULTATIONS LIST */}
              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  
                  {/* Search and Filters */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-purple-100 shadow-xs">
                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search patient, doctor, ref..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-purple-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    </div>

                    <div className="flex items-center space-x-2 w-full sm:w-auto text-xs font-semibold">
                      <SlidersHorizontal className="w-4 h-4 text-purple-700" />
                      <span className="text-gray-600">Filter Status:</span>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bold text-purple-900 focus:outline-none"
                      >
                        <option value="all">All Statuses</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  {/* Appointments Table / Grid */}
                  {loadingData ? (
                    <div className="py-12 text-center text-purple-700 flex justify-center items-center space-x-2">
                      <Loader2 className="w-6 h-6 animate-spin" />
                      <span className="font-bold text-xs">Loading consultations from Firestore...</span>
                    </div>
                  ) : filteredAppointments.length === 0 ? (
                    <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-gray-300 text-gray-500 space-y-2">
                      <p className="font-bold text-sm">No consultations match your search.</p>
                      <button
                        onClick={() => setActiveTab('add_booking')}
                        className="text-xs font-bold text-purple-700 underline"
                      >
                        + Create a new consultation booking
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredAppointments.map((app) => (
                        <div
                          key={app.id}
                          className="bg-white p-4 rounded-2xl border border-purple-150 shadow-xs hover:shadow-md transition-shadow space-y-3"
                        >
                          {/* Top Card Bar */}
                          <div className="flex items-center justify-between pb-2 border-b border-purple-100">
                            <span className="font-mono text-xs font-extrabold text-purple-900 bg-purple-100 px-2.5 py-1 rounded-lg">
                              {app.bookingRef || 'SAHA-BOOKING'}
                            </span>

                            <div className="flex items-center space-x-2">
                              {/* Status Selector */}
                              <select
                                value={app.status || 'confirmed'}
                                onChange={(e) => handleStatusChange(app.id, e.target.value)}
                                className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full border focus:outline-none cursor-pointer ${
                                  app.status === 'completed'
                                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                    : app.status === 'cancelled'
                                    ? 'bg-red-100 text-red-800 border-red-300'
                                    : 'bg-purple-100 text-purple-800 border-purple-300'
                                }`}
                              >
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>

                              {/* Delete */}
                              <button
                                onClick={() => handleDeleteAppointment(app.id)}
                                title="Delete Booking"
                                className="text-gray-400 hover:text-red-600 p-1 rounded-lg hover:bg-red-50 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Patient Info */}
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>
                              <p className="text-[10px] uppercase font-bold text-gray-400">Patient Details</p>
                              <p className="font-extrabold text-gray-900 text-sm mt-0.5">{app.userName || 'Anonymous'}</p>
                              <p className="text-gray-600 font-mono text-[11px] truncate">{app.userEmail}</p>
                              <p className="text-gray-600">{app.userPhone || 'No Phone'}</p>
                            </div>

                            <div>
                              <p className="text-[10px] uppercase font-bold text-gray-400">Specialist Doctor</p>
                              <p className="font-extrabold text-purple-900 text-sm mt-0.5">{app.doctorName}</p>
                              <p className="text-gray-500 text-[11px]">{app.doctorCredentials || 'Gynecologist'}</p>
                            </div>
                          </div>

                          {/* Date, Time & Mode */}
                          <div className="p-2.5 bg-purple-50/70 rounded-xl text-xs flex items-center justify-between text-purple-950 font-semibold">
                            <div className="flex items-center space-x-1.5">
                              <Calendar className="w-3.5 h-3.5 text-purple-700" />
                              <span>{app.date}</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                              <Clock className="w-3.5 h-3.5 text-purple-700" />
                              <span>{app.timeSlot}</span>
                            </div>
                            <span className="bg-white px-2 py-0.5 rounded border border-purple-200 text-[10px] font-bold text-purple-800">
                              {app.consultType === 'online' ? '💻 Online Video' : '🏥 Clinic'}
                            </span>
                          </div>

                          {app.topic && (
                            <p className="text-[11px] text-gray-600 bg-gray-50 p-2 rounded-lg italic">
                              <span className="font-bold text-gray-700 not-italic">Clinical Reason: </span>
                              "{app.topic}"
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              )}

              {/* TAB 2: HEALTH ASSESSMENTS RESPONSES */}
              {activeTab === 'assessments' && (
                <div className="space-y-4">
                  
                  {/* Search Bar */}
                  <div className="bg-white p-3.5 rounded-2xl border border-purple-100 shadow-xs flex items-center">
                    <div className="relative w-full sm:w-80">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search response by user name, email or goal..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-purple-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    </div>
                  </div>

                  {loadingData ? (
                    <div className="py-12 text-center text-purple-700 flex justify-center items-center space-x-2">
                      <Loader2 className="w-6 h-6 animate-spin" />
                      <span className="font-bold text-xs">Loading health assessment responses from Firestore...</span>
                    </div>
                  ) : filteredAssessments.length === 0 ? (
                    <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-gray-300 text-gray-500">
                      <p className="font-bold text-sm">No health assessment responses found.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredAssessments.map((ass) => (
                        <div
                          key={ass.id}
                          className="bg-white p-4 rounded-2xl border border-purple-150 shadow-xs space-y-3 relative"
                        >
                          <div className="flex items-center justify-between pb-2 border-b border-purple-100">
                            <div>
                              <p className="font-extrabold text-gray-900 text-sm">{ass.userName || 'Saha User'}</p>
                              <p className="text-[11px] text-gray-500 font-mono">{ass.userEmail}</p>
                            </div>

                            <div className="flex items-center space-x-2">
                              <span className="text-[10px] font-mono text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                                📅 {new Date(ass.createdAt || Date.now()).toLocaleDateString()}
                              </span>
                              <button
                                onClick={() => handleDeleteAssessment(ass.id)}
                                className="text-gray-400 hover:text-red-600 p-1 rounded-lg hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2 text-[11px] text-center">
                            <div className="bg-pink-50 p-2 rounded-xl border border-pink-100">
                              <p className="text-[9px] uppercase font-bold text-pink-600">Cycle Pattern</p>
                              <p className="font-extrabold text-pink-950 mt-0.5">{ass.cycleRegularity}</p>
                            </div>

                            <div className="bg-purple-50 p-2 rounded-xl border border-purple-100">
                              <p className="text-[9px] uppercase font-bold text-purple-600">Wellness Goal</p>
                              <p className="font-extrabold text-purple-950 mt-0.5">{ass.goal}</p>
                            </div>

                            <div className="bg-indigo-50 p-2 rounded-xl border border-indigo-100">
                              <p className="text-[9px] uppercase font-bold text-indigo-600">Top Symptom</p>
                              <p className="font-extrabold text-indigo-950 mt-0.5">{ass.topSymptom}</p>
                            </div>
                          </div>

                          <div className="p-3 bg-gray-50 rounded-xl text-xs text-gray-700 space-y-1">
                            <p className="font-bold text-purple-900">AI Result Summary:</p>
                            <p className="italic text-[11px]">"{ass.resultSummary}"</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              )}

              {/* TAB 3: ADD NEW BOOKING (ADMIN END) */}
              {activeTab === 'add_booking' && (
                <div className="max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-3xl border border-purple-150 shadow-md space-y-5">
                  <div className="border-b border-purple-100 pb-3">
                    <h4 className="text-lg font-extrabold text-gray-900">Add New Consultation (Admin End)</h4>
                    <p className="text-xs text-gray-500">
                      Directly register and schedule a doctor consultation for any patient manually.
                    </p>
                  </div>

                  {addSuccessMsg && (
                    <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs font-bold flex items-center space-x-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>{addSuccessMsg}</span>
                    </div>
                  )}

                  <form onSubmit={handleCreateAdminBooking} className="space-y-4 text-xs font-semibold">
                    
                    {/* Patient Name */}
                    <div className="space-y-1">
                      <label className="text-gray-700 block">Patient Full Name</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="e.g. Radhika Sen"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                        />
                      </div>
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-gray-700 block">Patient Email</label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                          <input
                            type="email"
                            required
                            value={patientEmail}
                            onChange={(e) => setPatientEmail(e.target.value)}
                            placeholder="radhika@example.com"
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-gray-700 block">Mobile Phone</label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                          <input
                            type="tel"
                            required
                            value={patientPhone}
                            onChange={(e) => setPatientPhone(e.target.value)}
                            placeholder="+91 98765 43210"
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Select Doctor */}
                    <div className="space-y-1">
                      <label className="text-gray-700 block">Assigned Doctor</label>
                      <select
                        value={selectedDoctorId}
                        onChange={(e) => setSelectedDoctorId(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-purple-200 font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                      >
                        {doctorsData.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name} — {doc.credentials} ({doc.experience})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date & Slot */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-gray-700 block">Consultation Date</label>
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-gray-700 block">Time Slot</label>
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
                      <label className="text-gray-700 block">Mode</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setConsultType('online')}
                          className={`py-2 px-3 rounded-xl border font-bold text-xs transition-all ${
                            consultType === 'online'
                              ? 'bg-purple-800 text-white border-purple-800'
                              : 'bg-white text-gray-700 border-gray-200'
                          }`}
                        >
                          💻 Online Video
                        </button>
                        <button
                          type="button"
                          onClick={() => setConsultType('in_person')}
                          className={`py-2 px-3 rounded-xl border font-bold text-xs transition-all ${
                            consultType === 'in_person'
                              ? 'bg-purple-800 text-white border-purple-800'
                              : 'bg-white text-gray-700 border-gray-200'
                          }`}
                        >
                          🏥 In-Person Clinic
                        </button>
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="space-y-1">
                      <label className="text-gray-700 block">Clinical Notes / Reason</label>
                      <textarea
                        rows={2}
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="Manual booking added by administrator..."
                        className="w-full px-3 py-2 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={addingBooking}
                      className="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
                    >
                      {addingBooking && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>{addingBooking ? 'Creating Booking...' : 'Submit Booking to Firestore'}</span>
                    </button>
                  </form>
                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
