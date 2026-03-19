# AksharCareers - Coming Soon Landing Page

A premium "Coming Soon" landing page for AksharCareers, a career and internships platform for students and early professionals in Africa.

## Tech Stack

- **Next.js 14+** (App Router) with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lenis** for smooth scrolling
- **lucide-react** for icons
- **next/font** for typography

## Features

- 🎨 Premium, modern design with custom color palette
- ✨ Smooth animations and micro-interactions
- 📱 Fully responsive (mobile-first)
- ♿ Accessibility features (semantic HTML, ARIA labels, reduced motion support)
- 📧 Waitlist form with email validation
- 🎯 Scroll-based reveals and progress indicator
- 🌊 Smooth scrolling with Lenis

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── waitlist/
│   │       └── route.ts      # API route for waitlist submissions
│   ├── globals.css           # Global styles and Tailwind directives
│   ├── layout.tsx            # Root layout with font configuration
│   └── page.tsx              # Main landing page
├── components/
│   ├── Features.tsx          # Features grid section
│   ├── Footer.tsx             # Footer component
│   ├── Hero.tsx              # Hero section with CTAs
│   ├── HowItWorks.tsx        # Timeline section
│   ├── Navbar.tsx            # Sticky navigation
│   ├── ScrollProgress.tsx    # Scroll progress indicator
│   ├── SectionWrapper.tsx    # Reusable section wrapper
│   ├── SmoothScrollProvider.tsx # Lenis smooth scroll provider
│   ├── SocialProof.tsx       # Trust chips section
│   └── WaitlistForm.tsx      # Email collection form
└── package.json
```

## Design Tokens

- **Colors:**
  - Navy Dark: `#06162E`
  - Navy Base: `#071B34`
  - Teal: `#20C997`
  - Orange: `#FF8A3D`
  - Text Primary: `#EAF2FF`
  - Text Secondary: `#A9B7D0`

## API Endpoints

- `POST /api/waitlist` - Submit email to waitlist (stores in-memory for now)

## Notes

- Waitlist entries are currently stored in-memory. Replace with a database in production.
- All animations respect `prefers-reduced-motion` for accessibility.
- The page is fully responsive and optimized for mobile devices.

## License

Private project for AksharCareers.
