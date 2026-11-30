# 🐾 Whisker Bureau — Department of Feline Permits

**▶ Play it:** https://rekew.github.io/whisker-bureau/

A bureaucracy game where **cats apply for official permits to cause household mischief** — and you're the clerk at Window 3 deciding who gets one.

![Whisker Bureau](https://img.shields.io/badge/React-19-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6) ![No assets](https://img.shields.io/badge/assets-100%25_procedural-ffb347)

## The idea

Every cat wants something: a permit to knock a glass off the kitchen counter, a *3 AM Zoomies* licence, six hours of *Sunbeam Occupancy*, the right to sleep on your keyboard. Each applicant slides a **Paw ID** and a **Form 27-B/MEOW** across the counter (sometimes a vet's **Clumsiness Waiver** too). You compare the paperwork with the rulebook and with the cat in front of you, then slam down **APPROVE** or **DENY**.

Each day Supervisor Biscuit (a grey tabby in a top hat and monocle) adds new regulations:

| Day | New regulations |
| --- | --- |
| 1 | Paw ID must not be expired · names must match letter by letter |
| 2 | Fur color on the ID must match the actual cat · no 3 AM Zoomies for kittens |
| 3 | Glass Knocking needs a Vet Clumsiness Waiver · Sunbeams are capped at 6 hours |
| 4 | Orange cats can't have Keyboard permits (Incident #4471) · hats must be declared |
| 5 | Box Sitting only for boxes *smaller* than the cat · every form needs the Ministry of Naps seal |
| 6+ | Endless overtime: every rule active, shorter shifts |

Let a rule-breaker through and **household chaos** rises: picture frames tilt, yarn rolls across the floor, mugs start falling, the whole office wobbles. Deny an innocent cat and they file a complaint. At 100% chaos *the household has fallen*.

## Features

- **Procedurally generated cats**: hand-built SVG with 6 fur colors, 4 coat patterns, 5 eye colors and 6 hats (top hat, beanie, crown, party hat, fez, cowboy). They blink, twitch their ears, get happy or grumpy, and squish when you pet them.
- **Rules engine**: every rule knows how to *check* a cat and how to *corrupt* a compliant one, so the generator can plant exactly the violations you've been taught. The ID photo is drawn from the ID's fur color, so a fur mismatch is something you actually *see*.
- **Interrogation**: ask the cat a question (costs 3 seconds). Guilty cats often slip ("What hat?"), but some innocent cats lie too.
- **Synthesized audio**: meows, purrs, stamp thuds, dings, buzzers and crashes are all generated live with the Web Audio API. No audio files.
- **Juice**: ink stamps that slam onto the form, screen shake on mistakes, streak bonuses, a chaos meter, confetti, and an end-of-day Polaroid wall of every cat you processed.
- **5-day story + endless overtime**, a personal best saved locally, and a share button for your result.
- **Responsive**: on desktop the rulebook sits beside the desk; on phones it becomes a slide-over and the stamps stick to the bottom of the screen. Keyboard shortcuts: `A` approve, `D` deny, `Q` interrogate, `R` rulebook.
- Respects `prefers-reduced-motion`.

## Tech

React 19 · TypeScript · Vite · plain CSS (no UI library) · state managed with `useReducer`. Deployed to GitHub Pages with GitHub Actions.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

```
src/
  game/        rules engine, cat generator, reducer, WebAudio synth
  components/  CatAvatar (SVG), Documents, Rulebook, Shift, screens
```

## How it was made: AI only

The whole project (idea, game design, code, art, sound, styling, README and deployment) was produced by **Claude Code** (model: Claude Opus 5.5). I didn't write any code by hand.

### The exact prompt

This is the exact text given to Claude Code as the only instruction:

```
Bonus Task. AI only project
Срок заканчивается 3 декабря 2026 г., 13:00
•
Допускается несколько отправок
•
Закрывается 3 декабря 2026 г., 13:00
Инструкции
Generate completely new React application with AI.
Requirements: Project idea has to be original, fun and as non-basic as possible. The application must be fully functional, interactive, visually appealing, responsive and deployed.
Submission:
Deployed application link
Github link with
your project code
Readme file with your project idea description and your exact prompt
You don't have to defend this task, you will receive your point if all requirements are met.
However I may grade +1 bonus point to selected projects that are particularly creative, fun, or impressive.
```
