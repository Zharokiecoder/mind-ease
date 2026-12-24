# 🌿 MindEase — AI Student Wellbeing & Support Companion

> **Empowering African University Students to Breathe Easier, Reflect, and Grow Every Single Day.**

---

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Groq](https://img.shields.io/badge/AI_Engine-Groq-F55036?style=for-the-badge)
![Deployment](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel)

---

## ✨ Key Features

### 1. 💬 AI Companion Chat (`/chat`)
- 24/7 empathetic conversational companion powered by **Groq (`openai/gpt-oss-120b`)**.
- Culturally aware, non-judgmental guidance tailored to Nigerian and African student life (supports English, Nigerian Pidgin, Hausa, Yoruba, and Igbo).

### 2. 📊 Mood Tracker & Daily Wellbeing Tips (`/mood`, `/dashboard`)
- Quick emoji check-ins (Amazing, Good, Okay, Low, Awful) with feeling tags.
- **Daily Wellbeing Tips**: Personalized, time-of-day aware tips on your dashboard.

### 3. 📖 Private Journal & AI Pattern Analysis (`/journal`)
- Private journaling with instant entry insights.
- **Pattern Analysis**: Parses recent journal entries to surface mood trends, stress triggers, positive habits, and a weekly wellbeing summary.

### 4. 🎯 Goal & Habit Coach (`/goals`)
- Track Academic, Wellbeing, and Habit goals with progress sliders.
- **AI Coaching**: Actionable, grounded next steps tailored to your goal and progress.

### 5. 🌙 Late Night Mode & Guided Breathing (`/latenight`)
- Soothing dark green interface designed for late-night reflection and sleepless nights.
- **Interactive 4-4-6 Guided Breathing**: Animated visual exercise to calm the nervous system, paired with gentle late-night chat.

---

## 🏗️ Technical Stack

- **Framework**: Next.js 16 (App Router, Route Handlers)
- **Language**: TypeScript
- **AI Core**: Groq SDK (`openai/gpt-oss-120b`) via `lib/groq.ts`
- **UI / UX**: Custom CSS Design Tokens, Framer Motion animations, Lucide React icons
- **Database / Auth**: Supabase

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Zharokiecoder/mind-ease.git
   cd mind-ease
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables (`.env.local`):**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   GROQ_API_KEY=your_groq_api_key
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

Built with ❤️ for students across Nigeria and Africa.
