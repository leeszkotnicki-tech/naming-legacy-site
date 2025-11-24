# Baby Name Generator - Tournament Showdown Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from Tinder's card mechanics, Duolingo's playful gamification, and sports tournament brackets. Creating an engaging, tactile game experience with bold typography and generous touch targets.

## Typography System
- **Headings**: Bold, rounded sans-serif (e.g., Inter, DM Sans) for playful energy
  - Hero/Page Title: text-5xl md:text-6xl font-bold
  - Name Cards: text-4xl md:text-5xl font-bold (names are the stars)
  - Section Headers: text-2xl md:text-3xl font-semibold
- **Body**: text-base md:text-lg for readability
- **UI Elements**: text-sm font-medium for buttons, labels

## Layout & Spacing System
**Spacing Scale**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, gap-8, py-16, etc.)

### Game Arena Layout
- **Container**: max-w-6xl centered, px-4 md:px-8
- **Card Battle Zone**: Full viewport height consideration with py-12 md:py-20
- **Vertical Rhythm**: Consistent py-16 md:py-24 between major sections

## Core Components

### 1. Hero Section (Landing/Start Screen)
- **Height**: 70vh with centered content
- **Structure**: 
  - Main headline with subtext
  - Large "Start Tournament" CTA button (px-12 py-6, rounded-2xl)
  - Quick stats preview ("Over 10,000 names", "Takes 2 minutes")
- **Background**: Playful illustration or pattern with soft shapes/baby-themed imagery

### 2. Tournament Card Interface
**Large Card Design** (Primary Game Component):
- **Card Dimensions**: 
  - Mobile: Full width minus padding, min-h-64
  - Desktop: w-80 to w-96, aspect-ratio close to square
- **Card Structure**:
  - Name (centered, large bold typography)
  - Origin/meaning (text-sm, subtle)
  - Syllable count badge (small pill, top-right corner)
- **Layout**: Two cards side-by-side on desktop (grid-cols-1 md:grid-cols-2 gap-8), stacked on mobile
- **Card States**: Default, hover (lift with shadow), selected (celebration)
- **Interactive Area**: Entire card is clickable with generous padding (p-8 md:p-12)

### 3. Progress Indicator System
- **Position**: Sticky top with backdrop blur
- **Elements**:
  - Round counter: "Round 3 of 5" (text-lg font-semibold)
  - Linear progress bar (h-2, rounded-full, transition smoothly)
  - Match counter: "8 names remaining" (text-sm)
- **Layout**: Horizontal flex with gap-6, py-4

### 4. Animation Specifications
**Card Entrance**: Scale from 0.9 to 1.0, opacity 0 to 1, duration-300, stagger 100ms between cards

**Card Selection**: 
- Selected card: scale-105, rotate-1, shadow-2xl
- Non-selected: opacity-50, scale-95
- Exit: slide-out opposite directions, duration-400

**Winner Reveal**: 
- Confetti burst effect (library-based)
- Card scales from center with rotate animation
- Fade-in trophy/crown icon above name
- Duration-700 with ease-out

**Micro-interactions**:
- Button press: scale-95 on active
- Card hover: translate-y-[-4px], enhanced shadow
- Progress bar fill: smooth transition-all duration-500

### 5. Winner Display (Final Screen)
**Layout**:
- Full-screen centered (min-h-screen flex items-center)
- Large winner card (max-w-md, scale-110)
- Celebratory headline above: "Your Winner!" (text-6xl)
- Name statistics grid below (2-column on mobile, 4-column on desktop)
- Action buttons row: "Play Again" (primary), "Save Results" (secondary)
- **Spacing**: gap-12 between elements, py-20

### 6. Tournament Bracket View (Optional Progress Screen)
- **Layout**: Horizontal scroll on mobile, full view on desktop
- **Structure**: Tree diagram with connecting lines
- **Node Size**: Small circles/squares (w-12 h-12) with overflow text
- **Active path**: Enhanced visual treatment
- **Spacing**: gap-8 between rounds, gap-4 between matches

## Component Library

### Buttons
- **Primary CTA**: Rounded-2xl, px-8 py-4, font-semibold, shadow-lg
- **Secondary**: Rounded-xl, px-6 py-3, border variant
- **Icon Buttons**: Rounded-full, w-12 h-12, centered icon

### Badges/Pills
- Small rounded-full, px-3 py-1, text-xs font-medium
- Used for: origin tags, syllable counts, "vs" indicators

### Cards (Beyond Name Cards)
- Rounded-3xl for game cards (more playful)
- Rounded-xl for info cards
- Shadow-xl for elevated cards, shadow-md for nested

## Images Section

### Hero Background Image
- **Type**: Whimsical baby-themed illustration or abstract pattern
- **Treatment**: Subtle, non-distracting background element
- **Placement**: Full-width behind hero content with overlay
- **Style**: Soft pastel tones, playful shapes (rattles, stars, clouds)

**Note**: Large hero image present on landing screen only. Game interface uses solid backgrounds with gradient overlays for card distinction.

### Button Treatment on Images
- Backdrop-blur-md on button background
- Semi-transparent background layer
- No custom hover states - rely on button component defaults

## Responsive Breakpoints
- **Mobile-first**: Single column, stacked cards, full-width CTAs
- **md (768px+)**: Two-column card battles, side-by-side layout
- **lg (1024px+)**: Enhanced spacing, max-w-6xl containers

## Polish Details
- **Touch Targets**: Minimum 44x44px (w-11 h-11)
- **Focus States**: Visible ring offsets for keyboard navigation
- **Loading States**: Skeleton cards with pulse animation during transitions
- **Empty States**: Friendly "No names left" with restart CTA
- **Error Handling**: Gentle inline messages, never blocking modals