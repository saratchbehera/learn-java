// ─── Auth Types ────────────────────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar_url?: string;
  due_date: string;
  pregnancy_week: number;
  country: string;
  language: string;
  religion?: Religion;
  astrology_preference?: boolean;
  created_at: string;
  updated_at: string;
}

export type Religion =
  | 'Hindu'
  | 'Muslim'
  | 'Christian'
  | 'Sikh'
  | 'Buddhist'
  | 'Jain'
  | 'Jewish'
  | 'Others';

export type AuthProvider =
  | 'google'
  | 'apple'
  | 'facebook'
  | 'twitter'
  | 'phone'
  | 'email';

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

// ─── Pregnancy Types ────────────────────────────────────────────────────────────
export interface PregnancyProgress {
  currentWeek: number;
  currentDay: number;
  currentMonth: number;
  daysRemaining: number;
  dueDate: string;
  trimester: 1 | 2 | 3;
  percentComplete: number;
}

export interface DailyDevelopment {
  week: number;
  day: number;
  babyDevelopment: string;
  organGrowth: string;
  weightEstimate: string;
  heightEstimate: string;
  scientificMilestone: string;
  funFact: string;
  fetusSizeComparison: string;
  motherBodyChange: string;
}

export interface WeeklyDevelopment {
  week: number;
  weekOverview: string;
  babyDevelopment: string;
  motherBodyChanges: string;
  symptoms: string[];
  commonProblems: Problem[];
  foodRecommendations: FoodRecommendation[];
  medicalPrecautions: string[];
  emotionalGuidance: string;
  doctorTips: string[];
  sleepRecommendations: string;
  babySize: BabySize;
  keyMilestones: string[];
}

export interface MonthlyDevelopment {
  month: number;
  summary: string;
  babyChanges: string;
  motherBodyChanges: string;
  majorMilestones: string[];
  healthConcerns: string[];
  recommendedTests: string[];
  dietGuidance: string;
  emotionalWellness: string;
}

export interface BabySize {
  fruitComparison: string;
  weightGrams: number;
  heightCm: number;
  emoji: string;
}

export interface Problem {
  name: string;
  whyItHappens: string;
  safeSolution: string;
  prevention: string;
  homeRemedies: string[];
  whenToSeeDoctor: string;
  severity: 'mild' | 'moderate' | 'severe';
}

export interface FoodRecommendation {
  category: string;
  foods: string[];
  benefits: string;
  avoid: string[];
}

// ─── Exercise Types ─────────────────────────────────────────────────────────────
export interface Exercise {
  id: string;
  name: string;
  description: string;
  duration: string;
  sets?: number;
  reps?: number;
  difficulty: 'Easy' | 'Moderate' | 'Light';
  trimesterSafe: (1 | 2 | 3)[];
  benefits: string[];
  steps: string[];
  precautions: string[];
  category: ExerciseCategory;
  targetArea: string[];
  imageEmoji: string;
}

export type ExerciseCategory =
  | 'Pelvic Floor'
  | 'Breathing'
  | 'Walking'
  | 'Yoga'
  | 'Stretching'
  | 'Kegel'
  | 'Labor Prep'
  | 'Mobility'
  | 'Posture';

// ─── Baby Name Types ─────────────────────────────────────────────────────────────
export interface BabyName {
  id: string;
  name: string;
  meaning: string;
  origin: string;
  pronunciation: string;
  religion: Religion | 'Universal';
  gender: 'Boy' | 'Girl' | 'Unisex';
  numerology: number;
  startingLetter: string;
  style: NameStyle[];
  zodiac?: string[];
  nakshatra?: string[];
  isTrending: boolean;
  isRoyal: boolean;
  isUnique: boolean;
}

export type NameStyle =
  | 'Modern'
  | 'Traditional'
  | 'Unique'
  | 'Trending'
  | 'Short'
  | 'Royal';

// ─── Health Tracker Types ───────────────────────────────────────────────────────
export interface WeightEntry {
  id: string;
  userId: string;
  weight: number;
  unit: 'kg' | 'lbs';
  date: string;
  week: number;
  note?: string;
}

export interface WaterEntry {
  id: string;
  userId: string;
  amount: number;
  unit: 'ml' | 'oz';
  date: string;
  time: string;
}

export interface MoodEntry {
  id: string;
  userId: string;
  mood: MoodType;
  note?: string;
  date: string;
  time: string;
}

export type MoodType =
  | 'happy'
  | 'excited'
  | 'calm'
  | 'anxious'
  | 'tired'
  | 'sad'
  | 'uncomfortable'
  | 'nauseous';

export interface KickCount {
  id: string;
  userId: string;
  count: number;
  sessionStart: string;
  sessionEnd?: string;
  date: string;
  week: number;
  note?: string;
}

export interface BloodPressureEntry {
  id: string;
  userId: string;
  systolic: number;
  diastolic: number;
  pulse: number;
  date: string;
  time: string;
  note?: string;
}

export interface SleepEntry {
  id: string;
  userId: string;
  hoursSlept: number;
  quality: 1 | 2 | 3 | 4 | 5;
  date: string;
  bedtime: string;
  wakeTime: string;
  note?: string;
}

export interface ContractionEntry {
  id: string;
  userId: string;
  startTime: string;
  endTime?: string;
  duration?: number;
  interval?: number;
  intensity: 'mild' | 'moderate' | 'strong';
}

export interface Appointment {
  id: string;
  userId: string;
  title: string;
  doctorName: string;
  location: string;
  dateTime: string;
  type: AppointmentType;
  notes?: string;
  reminder: boolean;
  reminderMinutes: number;
}

export type AppointmentType =
  | 'Checkup'
  | 'Ultrasound'
  | 'Blood Test'
  | 'Dental'
  | 'Specialist'
  | 'Other';

// ─── Notification Types ──────────────────────────────────────────────────────────
export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  scheduledFor?: string;
  read: boolean;
  createdAt: string;
}

export type NotificationType =
  | 'daily_development'
  | 'milestone'
  | 'hydration'
  | 'exercise'
  | 'appointment'
  | 'vitamin'
  | 'kick_count';

// ─── Navigation Types ──────────────────────────────────────────────────────────
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  Login: undefined;
  Register: undefined;
  OTPVerification: { phone: string };
  ForgotPassword: undefined;
  MainTabs: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  BabyDevelopment: undefined;
  MotherCare: undefined;
  Exercises: undefined;
  BabyNames: undefined;
  Profile: undefined;
};

export type DevelopmentStackParamList = {
  DevelopmentHome: undefined;
  WeekDetail: { week: number };
  DayDetail: { week: number; day: number };
  MonthDetail: { month: number };
};

export type ExerciseStackParamList = {
  ExerciseList: undefined;
  ExerciseDetail: { exerciseId: string };
};

export type NamesStackParamList = {
  NamesList: undefined;
  NameDetail: { nameId: string };
};

export type ProfileStackParamList = {
  ProfileHome: undefined;
  EditProfile: undefined;
  Appointments: undefined;
  AddAppointment: undefined;
  JournalList: undefined;
  AddJournal: undefined;
  Settings: undefined;
  Notifications: undefined;
  HospitalBagChecklist: undefined;
  DueDateCalculator: undefined;
};
