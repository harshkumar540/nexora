# Nexora Landing Page

A full dark cinematic landing page for a SaaS/AI business built with React + Vite + Tailwind CSS + TypeScript + shadcn/ui.

## Requirements
- Node.js 18+
- npm or yarn

## Setup & Run

Follow these steps:

1. Extract the downloaded ZIP file.

2. Open Terminal (Mac/Linux) or Command Prompt (Windows), and navigate to the extracted folder:
```bash
cd nexora
```

3. Install dependencies (only required once):
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to:
```
http://localhost:5173
```

## Build for production
```bash
npm run build
npm run preview
```

> Note: Internet connection required on first load for Google Fonts and Unsplash images.

## Tech Stack
- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Three.js (particle field)
- vanilla-tilt (3D card hover)
- GSAP-ready architecture

## Features
- Fullscreen video hero with parallax scroll
- Three.js WebGL particle field with mouse interaction
- Scroll parallax system (multi-speed layers)
- Text animations: GlitchText, ScrambleText, SplitReveal, TypewriterText, GradientFlowText
- Liquid glass morphism UI system
- 3D card tilt with glare on hover (vanilla-tilt)
- CSS scan-line + noise overlay
- Animated glow-pulse CTA buttons
- Sections: Navbar, Hero, Features, Stats, HowItWorks, Testimonials, Pricing, FinalCTA, Footer
- Fully responsive (parallax + tilt disabled on mobile)
- `prefers-reduced-motion` respected
