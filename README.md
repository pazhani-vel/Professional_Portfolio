# B Pazhani Vel — Developer Portfolio

A modern, dark-theme software developer portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion. All content (projects, skills, education, certifications) is pulled from `src/data/resume.ts`, which was generated directly from the uploaded resume.

## Tech Stack

- React 19 + Vite
- TypeScript
- Tailwind CSS v4
- Framer Motion (animations)
- React Router (page navigation)
- Lucide Icons + React Icons

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 to view it locally.

## Build for production

```bash
npm run build
```

Output goes to the `dist/` folder — deploy it to Vercel, Netlify, GitHub Pages, or any static host.

## Project Structure

```
src/
  components/   Reusable UI components (Navbar, Hero, ProjectCard, etc.)
  pages/        Home, Projects, Resume, Contact
  data/         resume.ts — single source of truth for all content
  index.css     Theme tokens (colors, fonts) + global styles
public/
  resume.pdf    Embedded/downloadable resume file
```

## Updating content

Edit `src/data/resume.ts` to update projects, skills, certifications, or personal info — every page reads from this file, so there's nothing to hunt down elsewhere.

To replace the resume PDF, swap out `public/resume.pdf` with your updated file (keep the same filename, or update the path in `src/components/ResumeViewer.tsx`).

## Customizing the theme

Colors and fonts are defined as CSS variables in `src/index.css` under the `@theme` block:

```css
--color-bg: #0F172A;
--color-card: #1E293B;
--color-primary: #7C3AED;
--color-secondary: #06B6D4;
--color-text: #F8FAFC;
--color-muted: #94A3B8;
```

Change these values to retheme the entire site.
