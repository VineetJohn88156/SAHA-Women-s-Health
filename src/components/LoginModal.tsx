import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Phone, Check, LogOut, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { Language } from '../types';
import {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  saveUserProfile,
  signOut,
  googleProvider,
  signInWithPopup,
  FirebaseUser
} from '../lib/firebase';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currentUser: FirebaseUser | null;
  intentReason?: string | null;
  onSuccess?: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  lang,
  currentUser,
  intentReason,
  onSuccess,
}) => {
  const isHindi = lang === 'hi';
  const [isSignUp, setIsSignUp] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    setGoogleLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Save profile in Firestore
      await saveUserProfile(user.uid, {
        email: user.email || '',
        displayName: user.displayName || 'Google User',
        phone: user.phoneNumber || '',
      });

      setSuccessMsg(isHindi ? 'गूगल से लॉगिन सफल!' : 'Signed in with Google successfully!');
      setTimeout(() => {
        setGoogleLoading(false);
        if (onSuccess) onSuccess();
        onClose();
      }, 800);
    } catch (err: any) {
      console.error('Google Auth Error:', err);
      let msg = err.message || 'Google sign-in failed. Please try again.';
      if (err.code === 'auth/popup-closed-by-user') {
        msg = isHindi ? 'लॉगिन विंडो बंद कर दी गई।' : 'Google login window was closed.';
      } else if (err.code === 'auth/cancelled-popup-request') {
        msg = isHindi ? 'अनुरोध रद्द कर दिया गया।' : 'Google login request was cancelled.';
      }
      setErrorMsg(msg);
      setGoogleLoading(false);
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (isSignUp) {
        // Sign Up Flow
        const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        const user = userCredential.user;

        if (name.trim()) {
          await updateProfile(user, { displayName: name.trim() });
        }

        // Save profile in Firestore
        await saveUserProfile(user.uid, {
          email: user.email || email,
          displayName: name.trim() || 'User',
          phone: phone.trim(),
        });

        setSuccessMsg(isHindi ? 'खाता सफलतापूर्वक बनाया गया!' : 'Account created successfully!');
      } else {
        // Sign In Flow
        await signInWithEmailAndPassword(auth, email.trim(), password);
        setSuccessMsg(isHindi ? 'सफलतापूर्वक लॉगिन हुआ!' : 'Signed in successfully!');
      }

      setTimeout(() => {
        setLoading(false);
        if (onSuccess) onSuccess();
        onClose();
      }, 1000);
    } catch (err: any) {
      console.error('Firebase Auth Error:', err);
      let msg = err.message || 'Authentication failed. Please check your credentials.';
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        msg = isHindi ? 'अमान्य ईमेल या पासवर्ड।' : 'Invalid email or password.';
      } else if (err.code === 'auth/email-already-in-use') {
        msg = isHindi ? 'यह ईमेल पहले से पंजीकृत है। कृपया लॉगिन करें।' : 'Email is already registered. Please sign in.';
      } else if (err.code === 'auth/weak-password') {
        msg = isHindi ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।' : 'Password must be at least 6 characters.';
      }
      setErrorMsg(msg);
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setSuccessMsg(isHindi ? 'लॉगआउट सफल' : 'Signed out successfully');
      setTimeout(() => onClose(), 800);
    } catch (err) {
      console.error('Logout error', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-purple-100 relative p-6 space-y-5">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Icon & Heading */}
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-700 mx-auto flex items-center justify-center text-2xl font-bold shadow-xs">
            🌸
          </div>
          <h3 className="text-xl font-extrabold text-gray-900">
            {currentUser
              ? (isHindi ? 'आपका साहा प्रोफ़ाइल' : 'Your Saha Profile')
              : isSignUp
              ? (isHindi ? 'नया खाता बनाएं' : 'Create Saha Account')
              : (isHindi ? 'साहा में लॉगिन करें' : 'Sign In to Saha')}
          </h3>

          {intentReason && !currentUser && (
            <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs font-semibold mt-2">
              🔒 {intentReason}
            </div>
          )}

          {!intentReason && !currentUser && (
            <p className="text-xs text-gray-500 font-medium">
              {isHindi ? 'अपनी साइकिल स्थिति, डॉक्टर अपॉइंटमेंट व स्वास्थ्य रिपोर्ट सहेजें' : 'Access your private cycle logs, doctor consultations & AI health reports'}
            </p>
          )}
        </div>

        {/* If user is ALREADY LOGGED IN */}
        {currentUser ? (
          <div className="space-y-4 py-2">
            <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 space-y-2 text-xs">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-sm">
                  {currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                  <p className="font-extrabold text-gray-900 text-sm">
                    {currentUser.displayName || 'Saha Member'}
                  </p>
                  <p className="text-gray-500 font-mono">{currentUser.email}</p>
                </div>
              </div>
              <div className="pt-2 border-t border-purple-200/60 flex items-center justify-between text-[11px] text-purple-800 font-semibold">
                <span>Account Status: Verified Member</span>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>
            </div>

            {successMsg && (
              <p className="text-xs font-bold text-emerald-600 text-center">{successMsg}</p>
            )}

            <div className="space-y-2">
              <button
                onClick={onClose}
                className="w-full bg-purple-700 hover:bg-purple-800 text-white font-bold py-3 rounded-xl text-xs shadow-md transition-all"
              >
                {isHindi ? 'जारी रखें' : 'Continue to App'}
              </button>

              <button
                onClick={handleLogout}
                className="w-full bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-600 font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center space-x-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>{isHindi ? 'लॉगआउट करें' : 'Sign Out'}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Sign In / Sign Up Form */
          <div className="space-y-4 text-xs font-medium">
            
            {/* Google Authentication Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading || loading}
              className="w-full flex items-center justify-center space-x-3 bg-white hover:bg-gray-50 text-gray-700 font-bold py-3 px-4 rounded-xl border border-purple-200 shadow-xs hover:shadow transition-all disabled:opacity-60 group"
            >
              {googleLoading ? (
                <Loader2 className="w-5 h-5 animate-spin text-purple-700" />
              ) : (
                <svg className="w-5 h-5 group-hover:scale-105 transition-transform" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              )}
              <span className="text-xs font-bold text-gray-800">
                {isHindi ? 'गूगल (Google) खाते से साइन इन करें' : 'Continue with Google Account'}
              </span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-2">
              <div className="border-t border-purple-100 w-full" />
              <span className="bg-white px-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider absolute">
                {isHindi ? 'या ईमेल से प्रवेश करें' : 'or with email'}
              </span>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
            
            {/* Toggle Sign In / Sign Up */}
            <div className="flex bg-purple-50 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(false);
                  setErrorMsg('');
                }}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  !isSignUp ? 'bg-purple-700 text-white shadow-xs' : 'text-purple-700'
                }`}
              >
                {isHindi ? 'लॉगिन (Sign In)' : 'Sign In'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsSignUp(true);
                  setErrorMsg('');
                }}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  isSignUp ? 'bg-purple-700 text-white shadow-xs' : 'text-purple-700'
                }`}
              >
                {isHindi ? 'साइन अप (Sign Up)' : 'Sign Up'}
              </button>
            </div>

            {/* Error / Success Messages */}
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-start space-x-2">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Full Name for Sign Up */}
            {isSignUp && (
              <div className="space-y-1">
                <label className="font-bold text-gray-700 block">
                  {isHindi ? 'पूरा नाम' : 'Full Name'}
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block">
                {isHindi ? 'ईमेल पता' : 'Email Address'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:ring-2 focus:ring-purple-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block">
                {isHindi ? 'पासवर्ड' : 'Password'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:ring-2 focus:ring-purple-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Phone Number for Sign Up */}
            {isSignUp && (
              <div className="space-y-1">
                <label className="font-bold text-gray-700 block">
                  {isHindi ? 'फ़ोन नंबर (ऐच्छिक)' : 'Mobile Number (Optional)'}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-purple-200 focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 via-purple-700 to-purple-900 text-white font-bold py-3.5 rounded-xl text-xs shadow-md hover:shadow-lg disabled:opacity-60 transition-all flex items-center justify-center space-x-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin text-white" />}
              <span>
                {loading
                  ? (isHindi ? 'प्रसंस्करण जारी...' : 'Processing...')
                  : isSignUp
                  ? (isHindi ? 'खाता बनाएं' : 'Create Account')
                  : (isHindi ? 'प्रवेश करें' : 'Sign In')}
              </span>
            </button>
          </form>
        </div>
        )}

        <p className="text-[10px] text-gray-400 text-center pt-1">
          🔒 Encrypted & Private • Firebase Auth Security
        </p>

      </div>
    </div>
  );
};
