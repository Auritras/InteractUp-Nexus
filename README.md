# InteractUp — Take the Stage

**Live site: https://interactup-nexus.vercel.app**

A reimagined website for [InteractUp](https://www.interactup.in), built for the InteractUp Nexus National Hackathon (Round 1: Website Reimagination Challenge).

InteractUp helps young people get past stage fear, so the site is built like a theatre: the curtain opens, a spotlight follows you, and you can step on stage yourself.

## What's in it

- **Spotlight hero.** The curtain parts on load and a spotlight follows your cursor (or finger) to light up the headline.
- **"Who's in the audience?"** Students, colleges and brands each pick a ticket, and the page reorders its sections around what that visitor came for.
- **The 30-second stage test.** A surprise impromptu topic and a 30-second clock. The browser's speech recognition transcribes you live, then shows your word count, speaking pace and filler words ("um", "like", "basically"…) with feedback. Nothing is recorded or stored. Browsers without speech recognition get a timed practice round.
- **Find your circle.** A four-question quiz that matches you to one of InteractUp's nine groups and links to its real application form. Or browse them all.
- **What's on.** Open competitions and workshops.
- **A full house.** Impact shown as a seating chart: 100 seats, each one standing for 50 members.
- **Partner with us.** Separate pitches for brands and colleges, plus an inquiry form that opens WhatsApp with the message ready to send.

All numbers, groups and links are taken from the current interactup.in.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Tech

React 19, Vite 6, Tailwind CSS 4, GSAP 3, Web Speech API. No backend.

Accessibility: keyboard focus styles, skip link, ARIA roles on the audience picker, tabs and live regions, and `prefers-reduced-motion` turns the curtain and spotlight animation off.
