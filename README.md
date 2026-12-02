# Aashikant Kumar — A Developer’s Sketchbook

A React portfolio exploring AI agents, agentic workflows, and full stack development. The site uses original anime and ink-wash illustrations, warm paper surfaces, serif typography, and GSAP scroll choreography.

## Run locally

```sh
npm install
npm run dev
```

```sh
npm run build
npm run preview
```

## Pages and appearance

Home, Work, About, Journal, Code, Contact, and Appearance share the paper-and-ink design system in `src/paper-theme.css`. The three paper palettes persist in browser storage. The illustrated introduction lives in `src/features/home/InkIntro.jsx`; reduced-motion preferences show a static introduction.

The Journal loads Medium posts through RSS2JSON. Code loads GitHub profile and repository data, with a contribution calendar. Remote feeds have bounded requests and recovery links when unavailable.

## Contact form

Configure `VITE_SERVICE_ID`, `VITE_TEMPLATE_ID`, and `VITE_EMAILJS_KEY` for your EmailJS service and template. Template field names are `name`, `email`, `subject`, and `textmessage`. The form preserves the message on delivery failure and resets after a successful response.

## Artwork

See `public/illustrations/CREDITS.md` for the original illustration briefs and reference. The previous experimental 3D room remains in the source tree with credits in `public/room/CREDITS.md`; it is not loaded by the current homepage.

## Stack

React 18, Vite, Tailwind CSS 4, React Router, GSAP, React Hook Form, and EmailJS.
