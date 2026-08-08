export type Language = 'en' | 'hi';

export interface Doctor {
  id: string;
  name: string;
  credentials: string;
  designation?: string;
  specialties: string[];
  image: string;
  location: string;
  hospital?: string;
  experience: string;
  phone?: string;
  whatsapp?: string;
  goldMedalist?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  userType: string;
  text: string;
  monthYear: string;
  category: 'app_user' | 'ivf_patient' | 'fertility';
}

export interface Video {
  id: string;
  title: string;
  category: string;
  duration: string;
  views: string;
  youtubeId: string;
}

export interface CycleData {
  lastPeriodDate: string; // YYYY-MM-DD
  cycleLength: number; // e.g., 28
  periodLength: number; // e.g., 5
  symptoms: string[];
  mood: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export interface Appointment {
  doctorId: string;
  doctorName: string;
  patientName: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  consultType: 'online' | 'in_person';
  topic: string;
}
