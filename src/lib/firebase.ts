import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  query,
  where,
  getDocs,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDDMH-QZeYAzMdXfX9jKwpug_wlJjY1mUs",
  authDomain: "saha-women-s-health.firebaseapp.com",
  projectId: "saha-women-s-health",
  storageBucket: "saha-women-s-health.firebasestorage.app",
  messagingSenderId: "407128697743",
  appId: "1:407128697743:web:6baa7d6146de03e0c079fa"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

const databaseId = "ai-studio-sahawomenshealth-e1bcfab3-8058-4f24-9a3f-ccf6ee55880a";
export const db = getFirestore(app, databaseId);

export type { FirebaseUser };

export const googleProvider = new GoogleAuthProvider();

export {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  signInWithPopup,
};

// Helper to save user document to Firestore
export async function saveUserProfile(userId: string, data: { email: string; displayName?: string; phone?: string }) {
  const userRef = doc(db, 'users', userId);
  await setDoc(userRef, {
    id: userId,
    email: data.email,
    displayName: data.displayName || '',
    phone: data.phone || '',
    updatedAt: new Date().toISOString(),
  }, { merge: true });
}

// Save doctor consultation booking to Firestore
export async function saveAppointmentToFirestore(appointment: {
  userId: string;
  userEmail: string;
  userName: string;
  userPhone: string;
  doctorId: string;
  doctorName: string;
  doctorCredentials?: string;
  doctorImage?: string;
  date: string;
  timeSlot: string;
  consultType: 'online' | 'in_person';
  topic: string;
  bookingRef: string;
}) {
  const colRef = collection(db, 'appointments');
  const docRef = await addDoc(colRef, {
    ...appointment,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  });
  return docRef.id;
}

// Get user appointments from Firestore
export async function getUserAppointmentsFromFirestore(userId: string) {
  const colRef = collection(db, 'appointments');
  const q = query(colRef, where('userId', '==', userId));
  const querySnapshot = await getDocs(q);
  const appointments: any[] = [];
  querySnapshot.forEach((docSnap) => {
    appointments.push({ id: docSnap.id, ...docSnap.data() });
  });
  return appointments;
}

// Save Health Assessment Response to Firestore
export async function saveAssessmentToFirestore(assessment: {
  userId: string;
  userEmail: string;
  userName?: string;
  cycleRegularity: string;
  goal: string;
  topSymptom: string;
  resultSummary: string;
}) {
  const colRef = collection(db, 'assessments');
  const docRef = await addDoc(colRef, {
    ...assessment,
    createdAt: new Date().toISOString(),
  });
  return docRef.id;
}

// Get user assessments from Firestore
export async function getUserAssessmentsFromFirestore(userId: string) {
  const colRef = collection(db, 'assessments');
  const q = query(colRef, where('userId', '==', userId));
  const querySnapshot = await getDocs(q);
  const assessments: any[] = [];
  querySnapshot.forEach((docSnap) => {
    assessments.push({ id: docSnap.id, ...docSnap.data() });
  });
  return assessments;
}

// Save or Update Cycle Logs in Firestore
export async function saveCycleLogToFirestore(userId: string, cycleData: {
  lastPeriodDate: string;
  cycleLength: number;
  periodLength: number;
  symptoms: string[];
  mood: string;
}) {
  const logRef = doc(db, 'cycle_logs', userId);
  await setDoc(logRef, {
    id: userId,
    userId: userId,
    ...cycleData,
    updatedAt: new Date().toISOString(),
  }, { merge: true });
}

// Get Cycle Log from Firestore
export async function getCycleLogFromFirestore(userId: string) {
  const logRef = doc(db, 'cycle_logs', userId);
  const snap = await getDoc(logRef);
  if (snap.exists()) {
    return snap.data();
  }
  return null;
}

// ADMIN: Get ALL Appointments from Firestore
export async function getAllAppointmentsFromFirestore() {
  const colRef = collection(db, 'appointments');
  const querySnapshot = await getDocs(colRef);
  const appointments: any[] = [];
  querySnapshot.forEach((docSnap) => {
    appointments.push({ id: docSnap.id, ...docSnap.data() });
  });
  // sort by newest created
  return appointments.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
}

// ADMIN: Get ALL Health Assessments from Firestore
export async function getAllAssessmentsFromFirestore() {
  const colRef = collection(db, 'assessments');
  const querySnapshot = await getDocs(colRef);
  const assessments: any[] = [];
  querySnapshot.forEach((docSnap) => {
    assessments.push({ id: docSnap.id, ...docSnap.data() });
  });
  return assessments.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
}

// ADMIN: Update Appointment Status
export async function updateAppointmentStatusInFirestore(appointmentId: string, status: string) {
  const appRef = doc(db, 'appointments', appointmentId);
  await updateDoc(appRef, { status, updatedAt: new Date().toISOString() });
}

// ADMIN: Delete Appointment
export async function deleteAppointmentFromFirestore(appointmentId: string) {
  const appRef = doc(db, 'appointments', appointmentId);
  await deleteDoc(appRef);
}

// ADMIN: Delete Assessment
export async function deleteAssessmentFromFirestore(assessmentId: string) {
  const assRef = doc(db, 'assessments', assessmentId);
  await deleteDoc(assRef);
}
