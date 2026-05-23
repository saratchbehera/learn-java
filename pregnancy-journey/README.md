# 🤱 Pregnancy Journey — Premium Pregnancy Companion App

A world-class, production-ready pregnancy tracking mobile application built with **React Native (Expo)** and **Supabase**. Designed to be a premium companion for mothers through every stage of pregnancy.

---

## ✨ Features

### 👶 Baby Development
- Day-by-day, week-by-week, and month-by-month baby development tracking
- Scientifically accurate fetal growth information
- Fruit size comparisons (poppy seed → watermelon)
- Key milestones, organ development details
- Nutritional guidance per week

### 🏠 Premium Home Dashboard
- Current pregnancy week, trimester, days remaining
- Baby visualization with size comparison
- Daily insights and health reminders
- Quick-tap water intake logging
- Mood tracker with emoji selection
- 6 quick action shortcuts

### 🌸 Mother Care
- 12+ common pregnancy problems with causes, solutions & home remedies
- Kick counter with session management
- Contraction timer with intensity tracking
- Blood pressure log
- Sleep tracker
- Weight tracking with BMI guidance

### 💪 Exercise Module
- 15+ pregnancy-safe exercises
- Trimester filtering (T1, T2, T3)
- Category filtering (Kegel, Yoga, Breathing, Labor Prep, etc.)
- Step-by-step instructions with safety precautions
- Medical disclaimer on every exercise

### 📝 Baby Names
- 35+ names across Hindu, Muslim, Christian, Sikh, Buddhist religions
- Filter by gender (Boy, Girl, Unisex)
- Filter by style (Modern, Traditional, Unique, Royal, Trending)
- Numerology score per name
- Zodiac and Nakshatra compatibility
- Favorites system
- Pronunciation guide

### 📊 Health Trackers
- Water intake (150/250/350/500ml quick-add)
- Daily mood logging
- Weight history
- Blood pressure log
- Sleep quality tracking
- Kick counter
- Contraction timer

### 👤 Profile & More
- Hospital bag checklist (Mother, Baby, Partner sections)
- Pregnancy progress summary
- Notification preferences
- App settings

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native (Expo SDK 56) |
| Language | TypeScript (strict mode) |
| Navigation | React Navigation v7 (Bottom Tabs + Native Stack) |
| State Management | Zustand + Immer |
| Backend | Supabase (PostgreSQL + Auth + Realtime) |
| Forms | React Hook Form + Zod validation |
| UI | Custom design system with Expo Linear Gradient |
| Icons | @expo/vector-icons (Ionicons) |
| Testing | Jest 29 + jest-expo |
| Date Handling | date-fns v4 |

---

## 📁 Project Structure

```
pregnancy-journey/
├── src/
│   ├── components/          # Reusable UI components
│   │   └── common/
│   │       ├── BabyVisualization.tsx
│   │       ├── GradientCard.tsx
│   │       ├── PremiumButton.tsx
│   │       ├── PremiumInput.tsx
│   │       └── ProgressRing.tsx
│   ├── data/                # Static data (all pregnancy content)
│   │   ├── babyNames.ts     # 35+ baby names with full details
│   │   ├── exercises.ts     # 15+ pregnancy-safe exercises
│   │   └── pregnancyData.ts # Week/month data, problems, insights
│   ├── lib/
│   │   └── supabase.ts      # Supabase client configuration
│   ├── navigation/
│   │   └── AppNavigator.tsx # Complete navigation stack
│   ├── screens/
│   │   ├── auth/            # Login, Register, OTP, Splash, Onboarding
│   │   ├── development/     # Baby Development screen
│   │   ├── exercises/       # Exercise list + detail modal
│   │   ├── home/            # Dashboard home screen
│   │   ├── mothercare/      # Mother care + health trackers
│   │   ├── names/           # Baby names browser
│   │   └── profile/         # Profile, settings, hospital bag
│   ├── store/
│   │   ├── authStore.ts     # Authentication state (Zustand)
│   │   └── trackingStore.ts # Health tracking state (Zustand)
│   ├── theme/
│   │   └── index.ts         # Complete design system
│   ├── types/
│   │   └── index.ts         # All TypeScript types/interfaces
│   ├── utils/
│   │   └── pregnancy.ts     # Pregnancy calculation utilities
│   └── __tests__/           # Unit tests (46 tests)
│       ├── babyNames.test.ts
│       ├── exercises.test.ts
│       ├── pregnancyData.test.ts
│       └── pregnancyUtils.test.ts
├── supabase/
│   └── schema.sql           # Complete database schema
├── App.tsx                  # App entry point
├── app.json                 # Expo configuration
├── babel.config.js
├── jest.config.js
├── tsconfig.json
└── .env.example
```

---

## 🚀 Setup Guide

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (for development testing)
- A Supabase account (free tier works)

### 1. Clone and Install

```bash
git clone <repository-url>
cd pregnancy-journey
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set Up Supabase Database

1. Create a new Supabase project at https://supabase.com
2. Go to SQL Editor in your Supabase dashboard
3. Run the contents of `supabase/schema.sql`
4. Enable Email auth, Phone auth, and Google OAuth in Auth settings

### 4. Run the App

```bash
# Start development server
npm start

# Run on iOS (requires macOS + Xcode)
npm run ios

# Run on Android (requires Android Studio)
npm run android

# Run on web (limited functionality)
npm run web
```

### 5. Test with Expo Go

- Install Expo Go on your iOS or Android device
- Scan the QR code from `npm start`
- The app will load on your device

---

## 🗄 Database Schema

See `supabase/schema.sql` for the complete schema. Key tables:

| Table | Purpose |
|-------|---------|
| `profiles` | Extended user profile with pregnancy data |
| `water_intake` | Daily water logging |
| `weight_entries` | Pregnancy weight tracking |
| `mood_entries` | Daily mood logging |
| `kick_counts` | Baby kick counter sessions |
| `blood_pressure` | BP monitoring log |
| `sleep_entries` | Sleep quality tracking |
| `contractions` | Labor contraction timer |
| `appointments` | Doctor appointment reminders |
| `favorites` | Saved names, exercises, articles |
| `journal_entries` | Pregnancy journal/diary |
| `medicine_reminders` | Medication reminders |

All tables use Row Level Security (RLS) — users can only access their own data.

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run type checking
npm run type-check
```

**Test Results:**
```
Test Suites: 4 passed, 4 total
Tests:       46 passed, 46 total
```

---

## 📱 Building for Production

### iOS (Expo EAS Build)

```bash
npm install -g eas-cli
eas login
eas build --platform ios --profile production
```

### Android (Expo EAS Build)

```bash
eas build --platform android --profile production
```

### Both Platforms

```bash
eas build --platform all --profile production
```

### EAS Build Profile Configuration

Create `eas.json`:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {
      "ios": {
        "resourceClass": "m-medium"
      }
    }
  }
}
```

---

## 🔒 Security

- Row Level Security enabled on all Supabase tables
- JWT authentication via Supabase Auth
- Tokens stored in Expo SecureStore (encrypted)
- OTP verification for phone login
- Input validation via Zod schemas
- No sensitive data in source code (env vars only)

---

## 🌍 Authentication Providers

The app supports:
- ✅ Email/Password (fully implemented)
- ✅ Phone + OTP (fully implemented via Supabase)
- ✅ Google OAuth (configured via Supabase)
- 🔧 Apple Sign-In (configure in Supabase + add Apple developer account)
- 🔧 Facebook (configure in Supabase OAuth settings)

---

## ⚕️ Medical Disclaimer

> This app provides general pregnancy information for educational purposes only. It does not replace professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for pregnancy-related concerns.

---

## 🎨 Design System

The app uses a custom design system in `src/theme/index.ts`:

- **Primary Color**: `#E91E8C` (rose pink)
- **Secondary Color**: `#9C27B0` (purple)
- **Typography**: System fonts (SF Pro on iOS, Roboto on Android)
- **Border Radius**: 4px to 9999px (full rounded)
- **Shadows**: 4 elevation levels

---

## 📄 License

MIT License — see LICENSE file for details.

---

Made with 💗 for every mother on her pregnancy journey.
