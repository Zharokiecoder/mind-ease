# 🌿 MindEase — 100% Offline AI Student Wellbeing & Academic Companion

> **Empowering African University Students to Breathe Easier, Study Smarter, and Grow Every Single Day.**
> 
> *Built for the **Build with Gemma Hackathon — GDG on Campus ABU Zaria** (Track 2: Gemma for Civic & Campus Life).*

---

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Google Gemma 4](https://img.shields.io/badge/AI_Model-Google_Gemma_4-4285F4?style=for-the-badge&logo=google)
![Offline First](https://img.shields.io/badge/Privacy-100%25_Offline-059669?style=for-the-badge)
![Deployment](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel)

---

## 📌 Executive Summary

Across Nigerian and African university campuses, students deal with heavy academic pressure, exam anxiety, and administrative friction daily. Existing digital tools often fail them for two major reasons:
1. **High Internet Data Costs**: Data subscriptions are expensive and campus Wi-Fi can be unreliable.
2. **Mental Health Privacy Fears**: Students hesitate to share personal burnout, academic struggles, or emotional stress with cloud platforms.

**MindEase** is a 100% offline-capable **Progressive Web Application (PWA)** powered on-device by **Google Gemma 4**. MindEase seamlessly connects student mental wellbeing with academic execution—providing empathetic chat support, mood tracking, AI journal analytics, study planning, note summarization, goal coaching, and campus guidance directly in the browser without requiring internet connectivity.

---

## ✨ Key Features & Product Suite

### 1. 💬 AI Companion Chat (`/chat`)
- 24/7 empathetic conversational companion powered by **Google Gemma 4**.
- Culturally aware, non-judgmental guidance tailored to Nigerian student life (handling exam results, campus pressure, relationships).

### 2. 📊 Mood Tracker & AI Journal Insights (`/journal`)
- Quick emoji check-ins (Amazing, Good, Okay, Low, Awful) with trigger tags (Calm, Anxious, Hopeful, Overwhelmed).
- **Gemma 4 Pattern Analysis**: Automatically parses private journal entries to surface weekly mood trends, stress triggers, positive habits, and a holistic wellbeing summary.

### 3. 📅 AI Study Planner (`/study-planner`)
- Input course names, exam dates, assignments, and available daily hours.
- **Personalized Blueprint**: Gemma 4 generates a multi-phase study plan (*Foundation Building*, *Deep Revision*, *Exam Readiness*) with customized daily Pomodoro schedules and rest blocks.

### 4. 📝 Note Summarizer & Study Tools (`/notes`)
- Paste raw lecture notes (e.g. Engineering Mechanics).
- **Instant AI Extraction**: Generates core summaries, key concepts, interactive flashcards, and self-test quizzes in seconds.

### 5. 🎯 Goal & Habit Coach (`/goals`)
- Track dual goals: Academic (e.g., *Improve CGPA*) and Personal Wellbeing (e.g., *Healthy Sleeping Routines*).
- **Gemma Coaching**: Provides step-by-step actionable advice to turn big targets into small daily wins.

### 6. 🏛️ Campus Resource Guide (`/campus`)
- Instant administrative assistant offering guidance on university procedures: exam deferral steps, library hours, counseling services, scholarships, and campus emergency contacts.

### 7. 🌙 Late Night Mode & Guided Breathing (`/latenight`)
- Soothing dark green interface designed for late-night study sessions and sleepless nights.
- **Interactive 4-4-6 Guided Breathing**: Animated visual exercise to calm the nervous system and alleviate panic or insomnia.

---

## 🏗️ Technical Architecture & Stack

- **Framework**: Next.js 15 (App Router, Server Actions)
- **Language**: TypeScript
- **AI Core**: Google Gemma 4 (Offline local inference architecture)
- **UI / UX**: Custom CSS Design Tokens, Framer Motion animations, Lucide React Icons, Glassmorphic Aesthetics
- **Database / Sync**: Supabase (Authentication & optional cloud backup)
- **Deployment**: Vercel

```
MindEase Architecture Overview:
[ User Browser / Device ]
   ├── Local Storage / Encrypted State
   ├── Next.js App Router UI Layer
   └── Google Gemma 4 Local Inference Engine
          ├── Empathetic Chat Engine
          ├── Journal Pattern Analyzer
          ├── Study Blueprint Generator
          ├── Note Summarizer & Flashcards
          └── Campus Guidance Agent
```

---

## 🎬 Product Demo Video

Watch the full **3-minute 50-second HD Demo Video** with synchronized audio narration covering all 25 slides:

- 📽️ **Local File**: [`MindEase_Demo_Video.mp4`](./MindEase_Demo_Video.mp4)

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
   NEXT_PUBLIC_SUPABASE_URL=https://wneeaikftovojgvszycc.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   OLLAMA_URL=http://localhost:11434
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏆 Hackathon Context

This project was created for the **Build with Gemma Hackathon (GDG on Campus ABU Zaria)**:
- **Track**: Track 2 — *Gemma for Civic & Campus Life*
- **Primary Goal**: Solves real-world student friction (exam stress, academic planning, administrative guidance) in an **offline / low-connectivity environment**.

---

## 📜 License & Acknowledgments

- Powered by **Google DeepMind's Gemma 4** open model family.
- Built with ❤️ for students across Nigeria and Africa.
