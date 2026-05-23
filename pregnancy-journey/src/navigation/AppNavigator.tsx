import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography } from '../theme';
import { useAuthStore } from '../store/authStore';

// Screens
import SplashScreen from '../screens/auth/SplashScreen';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import OTPScreen from '../screens/auth/OTPScreen';

import HomeScreen from '../screens/home/HomeScreen';
import BabyDevelopmentScreen from '../screens/development/BabyDevelopmentScreen';
import MotherCareScreen from '../screens/mothercare/MotherCareScreen';
import ExercisesScreen from '../screens/exercises/ExercisesScreen';
import BabyNamesScreen from '../screens/names/BabyNamesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const ONBOARDING_KEY = '@pregnancy_journey_onboarded';

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textTertiary,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 1,
          borderTopColor: Colors.borderLight,
          height: 84,
          paddingBottom: 20,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: Typography.fontSize.xs,
          fontWeight: Typography.fontWeight.semiBold,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icons: Record<string, { focused: string; unfocused: string }> = {
            Home: { focused: 'home', unfocused: 'home-outline' },
            BabyDevelopment: { focused: 'heart', unfocused: 'heart-outline' },
            MotherCare: { focused: 'medical', unfocused: 'medical-outline' },
            Exercises: { focused: 'fitness', unfocused: 'fitness-outline' },
            BabyNames: { focused: 'star', unfocused: 'star-outline' },
            Profile: { focused: 'person-circle', unfocused: 'person-circle-outline' },
          };
          const icon = icons[route.name];
          const iconName = focused ? icon?.focused : icon?.unfocused;
          if (focused) {
            return (
              <LinearGradient
                colors={[Colors.primaryLight, Colors.primary]}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name={iconName as any} size={22} color={Colors.white} />
              </LinearGradient>
            );
          }
          return <Ionicons name={iconName as any} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="BabyDevelopment" component={BabyDevelopmentScreen} options={{ tabBarLabel: 'Baby' }} />
      <Tab.Screen name="MotherCare" component={MotherCareScreen} options={{ tabBarLabel: 'Care' }} />
      <Tab.Screen name="Exercises" component={ExercisesScreen} options={{ tabBarLabel: 'Exercise' }} />
      <Tab.Screen name="BabyNames" component={BabyNamesScreen} options={{ tabBarLabel: 'Names' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: 'Profile' }} />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { user, isAuthenticated, isLoading, initializeAuth } = useAuthStore();
  const [appState, setAppState] = useState<'splash' | 'onboarding' | 'auth' | 'main'>('splash');
  const [authScreen, setAuthScreen] = useState<'login' | 'register' | 'otp'>('login');

  useEffect(() => {
    initializeAuth();
  }, []);

  const handleSplashFinish = async () => {
    if (isAuthenticated && user) {
      setAppState('main');
      return;
    }
    const onboarded = await AsyncStorage.getItem(ONBOARDING_KEY);
    if (onboarded) {
      setAppState('auth');
    } else {
      setAppState('onboarding');
    }
  };

  const handleOnboardingComplete = async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    setAppState('auth');
  };

  useEffect(() => {
    if (isAuthenticated && user && appState !== 'main') {
      setAppState('main');
    }
  }, [isAuthenticated, user]);

  if (isLoading && appState === 'splash') {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background }}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (appState === 'splash') {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  if (appState === 'onboarding') {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  if (appState === 'main' && isAuthenticated) {
    return (
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={MainTabs} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

  // Auth screens
  if (authScreen === 'register') {
    return <RegisterScreen onLogin={() => setAuthScreen('login')} />;
  }

  if (authScreen === 'otp') {
    return <OTPScreen onBack={() => setAuthScreen('login')} />;
  }

  return (
    <LoginScreen
      onRegister={() => setAuthScreen('register')}
      onForgotPassword={() => {}}
      onPhoneLogin={() => setAuthScreen('otp')}
    />
  );
}

export default AppNavigator;
