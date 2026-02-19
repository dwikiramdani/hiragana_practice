# Hiragana Master - Learning Website Specification

## 1. Project Overview

**Project Name:** Hiragana Master
**Project Type:** Interactive Web Application (PWA-ready)
**Core Functionality:** A beginner-friendly platform to memorize, write, and recognize Hiragana through guided lessons, quizzes, writing practice, and progress tracking.
**Target Users:** Total beginners, kids, adults preparing for JLPT N5, self-learners

---

## 2. UI/UX Specification

### 2.1 Layout Structure

**Pages:**
- Landing Page (/)
- Login (/login)
- Register (/register)
- Dashboard (/dashboard)
- Lesson List (/lessons)
- Lesson Detail (/lessons/[group])
- Character Detail (/character/[id])
- Writing Practice (/practice)
- Quiz (/quiz)
- Profile (/profile)
- Admin Panel (/admin)

**Responsive Breakpoints:**
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### 2.2 Color Palette - "Soft Sakura Learning"

| Purpose | Color | Hex |
|---------|-------|-----|
| Primary | Soft Sakura Pink | #F8C8DC |
| Primary Dark | Deep Pink | #E8A8C0 |
| Secondary | Soft Sky Blue | #CFE9F7 |
| Background | Off-white | #FAFAFA |
| Surface | Pure White | #FFFFFF |
| Accent | Mint Green | #B8EAD9 |
| Text Primary | Dark Gray | #333333 |
| Text Secondary | Medium Gray | #666666 |
| Text Muted | Light Gray | #999999 |
| Success | Light Green | #A3D9A5 |
| Warning | Soft Orange | #F7C59F |
| Error | Soft Red | #F5A3A3 |
| Streak Fire | Orange | #FF9F43 |

### 2.3 Typography

**Font Family:**
- Headings: "Nunito", sans-serif (rounded, friendly)
- Body: "Inter", sans-serif
- Japanese: "Noto Sans JP", sans-serif

**Font Sizes:**
- Hero Title: 48px (mobile: 32px)
- Page Title: 32px (mobile: 24px)
- Section Title: 24px (mobile: 20px)
- Large Character: 120px
- Body Large: 18px
- Body: 16px
- Small: 14px
- Caption: 12px

### 2.4 Spacing System

- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px

### 2.5 Components

**Navigation:**
- Sticky header with logo, nav links, user avatar
- Mobile: hamburger menu
- Progress indicator on lesson pages

**Buttons:**
- Primary: Pink background (#F8C8DC), dark text
- Secondary: White background, pink border
- Accent: Mint green background
- Hover: Scale 1.02, slight shadow
- Disabled: Opacity 0.5

**Cards:**
- White background
- Rounded corners (16px)
- Subtle shadow
- Hover: Lift effect

**Character Display:**
- Large centered character
- Stroke order animation
- Romaji below
- Example word with translation

**Progress Indicators:**
- Circular progress ring
- Linear progress bar
- Streak flame icon
- XP badge

---

## 3. Functionality Specification

### 3.1 Landing Page

**Hero Section:**
- Headline: "Master Hiragana in 7-14 Days"
- Subheadline: "Interactive lessons, writing practice, and quizzes"
- CTA Button: "Start Learning Free"
- Hero illustration: Animated Hiragana characters

**Features Section:**
- 3-4 feature cards with icons
- Learn, Practice, Quiz, Track Progress

**Roadmap Preview:**
- Visual timeline showing lesson groups
- Vowels → K-group → S-group → ... → Combinations

### 3.2 Authentication

**Login:**
- Email/Password fields
- Google OAuth button
- "Forgot Password" link
- "Don't have an account? Sign up"

**Register:**
- Email, Password, Confirm Password
- Name field
- Terms acceptance checkbox

**Guest Mode:**
- Limited access (first 2 lessons)
- Prompt to register to save progress

### 3.3 Learning Module

**Lesson Groups (12 total):**
1. Vowels (あいうえお) - 5 chars
2. K-group (かきくけこ) - 5 chars
3. S-group (さしすせそ) - 5 chars
4. T-group (たちつてと) - 5 chars
5. N-group (なにぬねの) - 5 chars
6. H-group (はひふへほ) - 5 chars
7. M-group (まみむめも) - 5 chars
8. Y-group (やゆよ) - 3 chars
9. R-group (らりるれろ) - 5 chars
10. W-group (わをん) - 3 chars
11. Dakuten (がぎぐげご etc) - 5 chars
12. Combinations (きゃ しゅ etc) - 9 chars

**Lesson Page:**
- Group title and description
- Character grid (2-3 columns)
- Each character card shows:
  - Hiragana character (large)
  - Romaji
  - Mastery indicator (empty/filled circle)
- "Start Lesson" button
- Estimated time: 5-10 min per group

**Character Detail:**
- Large character (200px)
- Stroke order animation (Framer Motion)
- Audio pronunciation button
- Romaji display
- Example word with meaning
- "Mark as Mastered" button
- Writing practice section

### 3.4 Writing Practice

**Canvas Features:**
- Touch/Mouse drawing
- Stroke color selection
- Clear button
- Undo button
- Show/hide guidelines toggle

**Stroke Validation (Simplified):**
- Basic direction checking
- Visual feedback (green for correct direction)

### 3.5 Quiz System

**Question Types:**
1. Multiple Choice - "What is this character?"
2. Audio Recognition - Play audio, choose correct character
3. Type Romaji - See character, type romaji
4. Matching - Match hiragana to romaji
5. Timed Challenge - Answer quickly for bonus points

**Scoring:**
- XP: 10-50 per correct answer
- Stars: 1-3 based on accuracy
- Accuracy percentage displayed

**Quiz Flow:**
- 10 questions per quiz
- 30 seconds per question (timed mode)
- Results screen with score, XP earned, stars
- "Try Again" and "Next Lesson" options

### 3.6 Progress Tracking

**Dashboard Shows:**
- Overall progress (X/71 characters)
- Progress bar per group
- Total XP
- Current Level (1-10)
- Study streak (days)
- Accuracy rate
- Last lesson completed
- Recommended next lesson

**Statistics:**
- Time spent learning
- Characters mastered
- Quizzes completed
- Average accuracy

### 3.7 Motivation System

**Streak:**
- Fire icon with day count
- Streak breaks reset counter
- Streak freeze (1 per week) - future feature

**XP & Levels:**
- XP from lessons, quizzes, practice
- Level thresholds:
  - Level 1: 0 XP
  - Level 2: 100 XP
  - Level 3: 300 XP
  - Level 4: 600 XP
  - Level 5: 1000 XP
  - Level 6: 1500 XP
  - Level 7: 2200 XP
  - Level 8: 3000 XP
  - Level 9: 4000 XP
  - Level 10: 5500 XP

**Achievements:**
- First Character
- First Lesson
- 7-Day Streak
- 100% Accuracy Quiz
- All Vowels Mastered
- All Characters Mastered

### 3.8 Admin Panel

**Features:**
- Character management (CRUD)
- Quiz management
- User statistics
- Failed character analytics
- Audio file management

---

## 4. Data Structure

### 4.1 Hiragana Character

```typescript
interface HiraganaCharacter {
  id: string;
  character: string;
  romaji: string;
  group: string;
  strokeOrder: string[]; // SVG path data
  audioUrl: string;
  exampleWord: string;
  exampleMeaning: string;
  isMastered: boolean;
}
```

### 4.2 User Progress

```typescript
interface UserProgress {
  userId: string;
  xp: number;
  level: number;
  streak: number;
  lastStudyDate: string;
  masteredCharacters: string[];
  completedLessons: string[];
  quizHistory: QuizResult[];
}
```

---

## 5. Acceptance Criteria

### Landing Page
- [ ] Hero section displays with animated elements
- [ ] Features section shows 4 key benefits
- [ ] Roadmap preview displays all 12 lesson groups
- [ ] CTA buttons navigate correctly
- [ ] Responsive on all breakpoints

### Authentication
- [ ] Login form validates input
- [ ] Register form validates input
- [ ] Guest mode works without login
- [ ] Session persists on refresh

### Learning
- [ ] All 12 lesson groups display correctly
- [ ] Characters show with stroke animations
- [ ] Audio plays when clicked
- [ ] Mastery can be toggled
- [ ] Progress saves to localStorage

### Writing Practice
- [ ] Canvas responds to touch/mouse
- [ ] Clear button resets canvas
- [ ] Stroke animation shows correct order

### Quiz
- [ ] Multiple question types work
- [ ] Score calculates correctly
- [ ] XP awards properly
- [ ] Results display after completion

### Progress
- [ ] Dashboard shows all stats
- [ ] XP and level update correctly
- [ ] Streak tracks daily activity
- [ ] Progress bars reflect actual data

---

## 6. Technical Implementation

### Tech Stack
- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Framer Motion
- localStorage (MVP persistence)
- Lucide React (icons)

### File Structure
```
/app
  /page.tsx (Landing)
  /login/page.tsx
  /register/page.tsx
  /dashboard/page.tsx
  /lessons/page.tsx
  /lessons/[group]/page.tsx
  /character/[id]/page.tsx
  /practice/page.tsx
  /quiz/page.tsx
  /admin/page.tsx
/components
  /ui (Button, Card, Input, etc.)
  /features (CharacterCard, StrokeAnimation, etc.)
/lib
  /data (hiragana.ts)
  /hooks (useProgress, useAuth)
  /utils
/types
  /index.ts
```
