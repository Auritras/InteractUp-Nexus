# InteractUp — Take the Stage

**Live site: https://interactup-nexus.vercel.app**

A reimagined website for [InteractUp](https://www.interactup.in), built for the InteractUp Nexus National Hackathon (Round 1: Website Reimagination Challenge).

InteractUp helps young people get past stage fear, so the site is built like a theatre: the curtain opens, a spotlight follows you, and you can step on stage yourself.

## What's in it

Every tab from the original site, each as its own page:

- **Home.** The curtain parts and a spotlight follows your cursor to light the headline. Students, colleges and brands each pick a ticket and get pointed to the tabs that matter to them.
- **Immersion.** The University Immersion Program in New Delhi: learning cycle, workshops, the Real Delhi Market Challenge, mind games, landmarks, a day-by-day schedule and a cohort budget estimator.
- **Speak Booth.** A 30-second impromptu speaking test with a live voice waveform. Speech is transcribed in the browser, then scored for pace and filler words, with feedback and a WhatsApp share. Nothing is recorded or stored.
- **Gallery.** Leader talks, debates, reels and workshops, filterable by type.
- **Streak Arena.** A working simulator of the certificate ladder (a loss pauses you, never resets you) and a LinkedIn post generator.
- **Circle Matches.** A four-question quiz that matches you to one of nine groups, plus the full application portal.
- **Announcements.** A timeline of community news and open slots.
- **Core Committee.** The 2026–27 committee with photos, and the benefits of volunteering.
- **Startup Launch** and **Mind Nutrients.** How each programme works and how to apply.
- **Impact & Brand.** Impact as a seating chart (each seat is 50 members) and separate partnership pitches for brands and colleges, with an inquiry form that opens WhatsApp.

All copy, numbers, photos and links come from the current interactup.in. Photos are loaded from interactup.in.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Tech

React 19, Vite 6, Tailwind CSS 4, GSAP 3, Web Speech API. No backend.

Accessibility: keyboard focus styles, skip link, ARIA roles on the audience picker, tabs and live regions, and `prefers-reduced-motion` turns the curtain and spotlight animation off.
