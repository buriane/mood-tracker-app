# Mood Tracker App

A modern mood tracking application built with Next.js, TypeScript, Tailwind CSS, and Zustand. Track your daily moods, add notes, and visualize your emotional patterns over time with beautiful animations and interactive charts.

![Mood Tracker App](https://img.shields.io/badge/Next.js-15.4.5-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-blue)
![Zustand](https://img.shields.io/badge/Zustand-Latest-orange)
![Recharts](https://img.shields.io/badge/Recharts-2.8-green)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-Latest-purple)

## Features

### Core Functionality

- **Daily Mood Tracking**: Track daily moods on a 1-5 scale with intuitive emoji indicators
- **One Entry Per Day**: Smart validation ensures only one mood entry per day with helpful error messages
- **Optional Notes**: Add contextual notes to capture thoughts and feelings (character limit for clean display)
- **Edit & Delete**: Modify or remove mood entries with elegant confirmation modals
- **Data Persistence**: Robust localStorage integration with comprehensive error handling
- **Responsive Design**: Mobile-first design optimized for all devices and screen sizes

### User Experience & Design

- **Clean & Modern UI**: Simple, intuitive interface that's easy to navigate
- **Smooth Animations**: Powered by Framer Motion for delightful micro-interactions
- **Modal-Based Interactions**: Clean modal system for adding and editing entries
- **Touch-Friendly**: Optimized for mobile devices with appropriate touch targets
- **Error Handling**: User-friendly error messages displayed contextually within forms

### Analytics & Insights

- **Statistics Dashboard**:
  - Total entries count with real-time updates
  - Average mood calculation with precision
  - Most frequent mood identification
  - Current streak tracking for consistency motivation
- **Interactive Charts** (Powered by Recharts):
  - Weekly mood trends with smooth line charts (7 days)
  - Monthly mood trends with comprehensive data (30 days)
  - Beautiful mood distribution visualization
  - Responsive chart design that adapts to screen size

## Technology Stack

### Frontend Framework
- **Next.js 15.4.5**: React framework with App Router for optimal performance
- **TypeScript**: Full type safety and enhanced developer experience
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development

### State Management & Data
- **Zustand**: Lightweight and intuitive state management
- **localStorage**: Client-side data persistence with error handling

### UI & Animations
- **Framer Motion**: Smooth animations and micro-interactions
- **Recharts**: Beautiful and responsive data visualization
- **Lucide React**: Clean and consistent icon system

### Code Quality
- **ESLint**: Code linting and best practices enforcement
- **Clean Architecture**: Well-structured, maintainable, and reusable code
- **TypeScript Strict Mode**: Enhanced type safety and error prevention

## Key Implementation Highlights

### Smart Validation System
- **One Entry Per Day**: Prevents duplicate entries with intelligent date checking
- **Real-time Validation**: Immediate feedback for form inputs
- **Contextual Error Messages**: Errors displayed directly in forms, not as intrusive popups

### Responsive Design Excellence
- **Mobile-First Approach**: Optimized for touch interactions
- **Adaptive Layouts**: Grid systems that work across all screen sizes
- **Touch-Friendly Elements**: Appropriately sized buttons and input areas

### Animation & User Experience
- **Subtle Motion**: Framer Motion animations that enhance without overwhelming
- **Loading States**: Clear feedback during app loading and form submissions
- **Smooth Transitions**: Elegant page and component transitions

### Code Architecture
- **Component Reusability**: Modular components with clear separation of concerns
- **Type Safety**: Comprehensive TypeScript interfaces and type definitions
- **Clean Code Practices**: Readable, maintainable, and well-documented code

## Getting Started

### Prerequisites
- Node.js 18.0.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/buriane/mood-tracker-app
   cd mood-tracker-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Add Your First Mood Entry**
   - Click the "+" button to open the mood entry modal
   - Select your current mood level (1-5 scale)
   - Optionally add a note to capture context
   - Save your entry

2. **View Your Mood History**
   - Browse your mood entries in the main dashboard
   - Each card shows date, mood level, and truncated notes
   - View detailed statistics and trends

3. **Edit or Delete Entries**
   - Click the edit icon on any mood card
   - Modify mood level, date, or notes
   - Delete entries with confirmation modal

4. **Analyze Your Patterns**
   - View comprehensive statistics in the insights section
   - Explore interactive charts for weekly and monthly trends
   - Track your mood consistency with streak counters
