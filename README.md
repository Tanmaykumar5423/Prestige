# PRESTIGE Real Estate

A Parisian haute-couture inspired luxury real estate portfolio built with **React**, **TypeScript**, **Framer Motion**, **Vite**, and an integrated **Google Gemini** (`@google/genai`) AI chat assistant.

## Key Components

- `components/AIChat.tsx` & `services/geminiService.ts` — Gemini-powered property concierge assistant.
- `components/ArtistCard.tsx` — Curated listing/feature card.
- `components/FluidBackground.tsx` — Animated ambient background.
- `components/CustomCursor.tsx` & `components/GlitchText.tsx` — Visual polish and typography effects.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- A Google Gemini API key (for the AI chat assistant)

### Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` file with your API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Tech Stack

- **React 19**, **TypeScript 5.8**, **Vite 6**
- **Framer Motion**, **Lucide Icons**
- **@google/genai**
