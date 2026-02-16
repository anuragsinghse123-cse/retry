# SocietyHub – College Society Management System

A production-ready React + Vite + TypeScript frontend for managing college societies, events, and AI-powered recommendations.

## Stack

- **React 19** + **Vite 7** + **TypeScript**
- **Tailwind CSS 3.4+** (dark mode via `dark` class)
- **Framer Motion** (page transitions, hover, theme toggle)
- **React Router v6.4+** (lazy-loaded routes)
- **Recharts** (line & doughnut charts)
- **lucide-react** (icons)
- **Context API** (theme only, no Redux)
- **clsx** (class names)

## Setup

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Features

- **Theme**: Light/Dark with animated sun/moon toggle, `localStorage` persistence, gradient background transition
- **Layout**: Collapsible glass sidebar (desktop), bottom nav (mobile), navbar with search, notifications, profile
- **Pages**: Dashboard (stats, Recharts, activity, upcoming events), Societies (3D tilt cards), Events (capacity bars, status badges), AI (recommendations + floating chatbot)
- **Design**: 8px grid, `rounded-3xl`, glassmorphism, neon accents (`#00f5ff`, `#a855f7`), Inter font

## Structure

```
src/
  components/   # ThemeToggle, GlassCard, StatCard, SocietyCard, EventCard, Sidebar, Navbar, BottomNav, Layout
  context/      # ThemeContext
  hooks/        # (optional custom hooks)
  pages/        # Dashboard, Societies, Events, AI
```

## Routes

- `/` – Dashboard
- `/societies` – Societies grid
- `/events` – Events list
- `/ai` – AI recommendations + floating chatbot
