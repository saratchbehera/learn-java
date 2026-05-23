import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { format } from 'date-fns';
import {
  WeightEntry, WaterEntry, MoodEntry, KickCount,
  BloodPressureEntry, SleepEntry, ContractionEntry, Appointment, MoodType,
} from '../types';
import { supabase } from '../lib/supabase';

interface TrackingState {
  weightEntries: WeightEntry[];
  waterIntake: WaterEntry[];
  moodEntries: MoodEntry[];
  kickCounts: KickCount[];
  bpEntries: BloodPressureEntry[];
  sleepEntries: SleepEntry[];
  contractions: ContractionEntry[];
  appointments: Appointment[];
  todayWaterMl: number;
  waterGoalMl: number;
  activeKickSession: KickCount | null;
  activeContractionSession: ContractionEntry | null;
  isLoading: boolean;
  error: string | null;
}

interface TrackingActions {
  // Water
  logWater: (amount: number, userId: string) => Promise<void>;
  setWaterGoal: (ml: number) => void;
  fetchTodayWater: (userId: string) => Promise<void>;

  // Weight
  logWeight: (weight: number, unit: 'kg' | 'lbs', userId: string, week: number) => Promise<void>;
  fetchWeightHistory: (userId: string) => Promise<void>;

  // Mood
  logMood: (mood: MoodType, note: string | undefined, userId: string) => Promise<void>;
  fetchTodayMood: (userId: string) => Promise<void>;

  // Kick counter
  startKickSession: (userId: string, week: number) => void;
  recordKick: () => void;
  endKickSession: (userId: string) => Promise<void>;

  // BP
  logBloodPressure: (systolic: number, diastolic: number, pulse: number, userId: string) => Promise<void>;
  fetchBPHistory: (userId: string) => Promise<void>;

  // Sleep
  logSleep: (hours: number, quality: 1|2|3|4|5, bedtime: string, wakeTime: string, userId: string) => Promise<void>;

  // Contractions
  startContraction: (userId: string) => void;
  stopContraction: (intensity: 'mild' | 'moderate' | 'strong') => void;
  clearContractions: () => void;

  // Appointments
  addAppointment: (appointment: Omit<Appointment, 'id'>) => Promise<void>;
  fetchAppointments: (userId: string) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
}

type TrackingStore = TrackingState & TrackingActions;

export const useTrackingStore = create<TrackingStore>()(
  immer((set, get) => ({
    weightEntries: [],
    waterIntake: [],
    moodEntries: [],
    kickCounts: [],
    bpEntries: [],
    sleepEntries: [],
    contractions: [],
    appointments: [],
    todayWaterMl: 0,
    waterGoalMl: 2500,
    activeKickSession: null,
    activeContractionSession: null,
    isLoading: false,
    error: null,

    logWater: async (amount, userId) => {
      const entry: WaterEntry = {
        id: `water-${Date.now()}`,
        userId,
        amount,
        unit: 'ml',
        date: format(new Date(), 'yyyy-MM-dd'),
        time: new Date().toISOString(),
      };
      set(state => {
        state.waterIntake.push(entry);
        state.todayWaterMl += amount;
      });
      try {
        await supabase.from('water_intake').insert(entry);
      } catch (e) {
        // Continue with local state
      }
    },

    setWaterGoal: (ml) => set(state => { state.waterGoalMl = ml; }),

    fetchTodayWater: async (userId) => {
      try {
        const today = format(new Date(), 'yyyy-MM-dd');
        const { data } = await supabase
          .from('water_intake')
          .select('*')
          .eq('user_id', userId)
          .eq('date', today);

        if (data) {
          const total = data.reduce((sum: number, e: any) => sum + e.amount, 0);
          set(state => {
            state.waterIntake = data as WaterEntry[];
            state.todayWaterMl = total;
          });
        }
      } catch (e) {}
    },

    logWeight: async (weight, unit, userId, week) => {
      const entry: WeightEntry = {
        id: `weight-${Date.now()}`,
        userId,
        weight,
        unit,
        date: format(new Date(), 'yyyy-MM-dd'),
        week,
      };
      set(state => { state.weightEntries.unshift(entry); });
      try {
        await supabase.from('weight_entries').insert({ ...entry, user_id: userId });
      } catch (e) {}
    },

    fetchWeightHistory: async (userId) => {
      try {
        const { data } = await supabase
          .from('weight_entries')
          .select('*')
          .eq('user_id', userId)
          .order('date', { ascending: false })
          .limit(20);
        if (data) set(state => { state.weightEntries = data as WeightEntry[]; });
      } catch (e) {}
    },

    logMood: async (mood, note, userId) => {
      const entry: MoodEntry = {
        id: `mood-${Date.now()}`,
        userId,
        mood,
        note,
        date: format(new Date(), 'yyyy-MM-dd'),
        time: new Date().toISOString(),
      };
      set(state => { state.moodEntries.unshift(entry); });
      try {
        await supabase.from('mood_entries').insert({ ...entry, user_id: userId });
      } catch (e) {}
    },

    fetchTodayMood: async (userId) => {
      try {
        const today = format(new Date(), 'yyyy-MM-dd');
        const { data } = await supabase
          .from('mood_entries')
          .select('*')
          .eq('user_id', userId)
          .eq('date', today)
          .order('time', { ascending: false })
          .limit(1);
        if (data?.length) {
          set(state => { state.moodEntries = data as MoodEntry[]; });
        }
      } catch (e) {}
    },

    startKickSession: (userId, week) => {
      const session: KickCount = {
        id: `kick-${Date.now()}`,
        userId,
        count: 0,
        sessionStart: new Date().toISOString(),
        date: format(new Date(), 'yyyy-MM-dd'),
        week,
      };
      set(state => { state.activeKickSession = session; });
    },

    recordKick: () => {
      set(state => {
        if (state.activeKickSession) {
          state.activeKickSession.count += 1;
        }
      });
    },

    endKickSession: async (userId) => {
      const session = get().activeKickSession;
      if (!session) return;
      const completed = { ...session, sessionEnd: new Date().toISOString() };
      set(state => {
        state.kickCounts.unshift(completed);
        state.activeKickSession = null;
      });
      try {
        await supabase.from('kick_counts').insert({ ...completed, user_id: userId });
      } catch (e) {}
    },

    logBloodPressure: async (systolic, diastolic, pulse, userId) => {
      const entry: BloodPressureEntry = {
        id: `bp-${Date.now()}`,
        userId,
        systolic,
        diastolic,
        pulse,
        date: format(new Date(), 'yyyy-MM-dd'),
        time: new Date().toISOString(),
      };
      set(state => { state.bpEntries.unshift(entry); });
      try {
        await supabase.from('blood_pressure').insert({ ...entry, user_id: userId });
      } catch (e) {}
    },

    fetchBPHistory: async (userId) => {
      try {
        const { data } = await supabase
          .from('blood_pressure')
          .select('*')
          .eq('user_id', userId)
          .order('date', { ascending: false })
          .limit(10);
        if (data) set(state => { state.bpEntries = data as BloodPressureEntry[]; });
      } catch (e) {}
    },

    logSleep: async (hours, quality, bedtime, wakeTime, userId) => {
      const entry: SleepEntry = {
        id: `sleep-${Date.now()}`,
        userId,
        hoursSlept: hours,
        quality,
        date: format(new Date(), 'yyyy-MM-dd'),
        bedtime,
        wakeTime,
      };
      set(state => { state.sleepEntries.unshift(entry); });
      try {
        await supabase.from('sleep_entries').insert({ ...entry, user_id: userId });
      } catch (e) {}
    },

    startContraction: (userId) => {
      const entry: ContractionEntry = {
        id: `con-${Date.now()}`,
        userId,
        startTime: new Date().toISOString(),
        intensity: 'mild',
      };
      set(state => { state.activeContractionSession = entry; });
    },

    stopContraction: (intensity) => {
      const active = get().activeContractionSession;
      if (!active) return;
      const endTime = new Date().toISOString();
      const start = new Date(active.startTime);
      const end = new Date(endTime);
      const duration = Math.round((end.getTime() - start.getTime()) / 1000);

      const prev = get().contractions;
      const lastEnd = prev.length > 0 ? prev[0].endTime : undefined;
      const interval = lastEnd
        ? Math.round((start.getTime() - new Date(lastEnd).getTime()) / 1000)
        : undefined;

      const completed: ContractionEntry = {
        ...active,
        endTime,
        duration,
        interval,
        intensity,
      };
      set(state => {
        state.contractions.unshift(completed);
        state.activeContractionSession = null;
      });
    },

    clearContractions: () => set(state => { state.contractions = []; }),

    addAppointment: async (appointment) => {
      const newAppointment: Appointment = { ...appointment, id: `apt-${Date.now()}` };
      set(state => { state.appointments.push(newAppointment); });
      try {
        await supabase.from('appointments').insert({ ...newAppointment, user_id: appointment.userId });
      } catch (e) {}
    },

    fetchAppointments: async (userId) => {
      try {
        const { data } = await supabase
          .from('appointments')
          .select('*')
          .eq('user_id', userId)
          .order('date_time', { ascending: true });
        if (data) set(state => { state.appointments = data as Appointment[]; });
      } catch (e) {}
    },

    deleteAppointment: async (id) => {
      set(state => { state.appointments = state.appointments.filter(a => a.id !== id); });
      try {
        await supabase.from('appointments').delete().eq('id', id);
      } catch (e) {}
    },
  }))
);
