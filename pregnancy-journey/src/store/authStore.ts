import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthState } from '../types';
import { supabase } from '../lib/supabase';

interface AuthStore extends AuthState {
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, userData: Partial<User>) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  sendOTP: (phone: string) => Promise<void>;
  verifyOTP: (phone: string, token: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  clearError: () => void;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  immer((set, get) => ({
    user: null,
    isLoading: false,
    isAuthenticated: false,
    error: null,

    initializeAuth: async () => {
      set(state => { state.isLoading = true; });
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();

          if (profile) {
            set(state => {
              state.user = profile as User;
              state.isAuthenticated = true;
            });
          }
        }
      } catch (error) {
        // Silent fail on init
      } finally {
        set(state => { state.isLoading = false; });
      }
    },

    signInWithEmail: async (email: string, password: string) => {
      set(state => { state.isLoading = true; state.error = null; });
      try {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;

        if (data.user) {
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .single();

          if (profileError) throw profileError;

          set(state => {
            state.user = profile as User;
            state.isAuthenticated = true;
          });
        }
      } catch (err: any) {
        set(state => { state.error = err.message || 'Sign in failed'; });
        throw err;
      } finally {
        set(state => { state.isLoading = false; });
      }
    },

    signUpWithEmail: async (email: string, password: string, userData: Partial<User>) => {
      set(state => { state.isLoading = true; state.error = null; });
      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name: userData.name },
          },
        });
        if (error) throw error;

        if (data.user) {
          const profileData = {
            id: data.user.id,
            email,
            name: userData.name ?? '',
            phone: userData.phone ?? '',
            due_date: userData.due_date ?? new Date().toISOString().split('T')[0],
            pregnancy_week: userData.pregnancy_week ?? 1,
            country: userData.country ?? 'US',
            language: userData.language ?? 'en',
            religion: userData.religion ?? null,
            astrology_preference: userData.astrology_preference ?? false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };

          const { error: insertError } = await supabase
            .from('profiles')
            .insert(profileData);

          if (insertError) throw insertError;

          set(state => {
            state.user = profileData as User;
            state.isAuthenticated = true;
          });
        }
      } catch (err: any) {
        set(state => { state.error = err.message || 'Sign up failed'; });
        throw err;
      } finally {
        set(state => { state.isLoading = false; });
      }
    },

    signInWithGoogle: async () => {
      set(state => { state.isLoading = true; state.error = null; });
      try {
        const { data, error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: 'pregnancyjourney://auth/callback',
          },
        });
        if (error) throw error;
      } catch (err: any) {
        set(state => { state.error = err.message || 'Google sign in failed'; });
        throw err;
      } finally {
        set(state => { state.isLoading = false; });
      }
    },

    sendOTP: async (phone: string) => {
      set(state => { state.isLoading = true; state.error = null; });
      try {
        const { error } = await supabase.auth.signInWithOtp({ phone });
        if (error) throw error;
      } catch (err: any) {
        set(state => { state.error = err.message || 'Failed to send OTP'; });
        throw err;
      } finally {
        set(state => { state.isLoading = false; });
      }
    },

    verifyOTP: async (phone: string, token: string) => {
      set(state => { state.isLoading = true; state.error = null; });
      try {
        const { data, error } = await supabase.auth.verifyOtp({
          phone,
          token,
          type: 'sms',
        });
        if (error) throw error;

        if (data.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .single();

          set(state => {
            state.user = (profile || {
              id: data.user!.id,
              phone,
              name: '',
              email: '',
              due_date: '',
              pregnancy_week: 1,
              country: 'US',
              language: 'en',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            }) as User;
            state.isAuthenticated = true;
          });
        }
      } catch (err: any) {
        set(state => { state.error = err.message || 'OTP verification failed'; });
        throw err;
      } finally {
        set(state => { state.isLoading = false; });
      }
    },

    sendPasswordReset: async (email: string) => {
      set(state => { state.isLoading = true; state.error = null; });
      try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: 'pregnancyjourney://auth/reset-password',
        });
        if (error) throw error;
      } catch (err: any) {
        set(state => { state.error = err.message || 'Password reset failed'; });
        throw err;
      } finally {
        set(state => { state.isLoading = false; });
      }
    },

    updateProfile: async (data: Partial<User>) => {
      set(state => { state.isLoading = true; state.error = null; });
      try {
        const userId = get().user?.id;
        if (!userId) throw new Error('Not authenticated');

        const { error } = await supabase
          .from('profiles')
          .update({ ...data, updated_at: new Date().toISOString() })
          .eq('id', userId);

        if (error) throw error;

        set(state => {
          if (state.user) {
            Object.assign(state.user, data);
          }
        });
      } catch (err: any) {
        set(state => { state.error = err.message || 'Profile update failed'; });
        throw err;
      } finally {
        set(state => { state.isLoading = false; });
      }
    },

    signOut: async () => {
      set(state => { state.isLoading = true; });
      try {
        await supabase.auth.signOut();
        await AsyncStorage.clear();
        set(state => {
          state.user = null;
          state.isAuthenticated = false;
          state.error = null;
        });
      } catch (err: any) {
        set(state => { state.error = err.message; });
      } finally {
        set(state => { state.isLoading = false; });
      }
    },

    clearError: () => set(state => { state.error = null; }),
  }))
);
