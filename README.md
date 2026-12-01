<img width="1200" height="768" alt="Screenshot 2026-12-01 at 5 39 22 AM" src="https://github.com/user-attachments/assets/546e2648-2480-4c91-a5bc-a4e0ee906c3a" />


# Angle Lab 
- A responsive web application that helps billiards enthusiasts fine-tune 8-ball, cut-angle skills, and ghost-ball aiming. 

## Tech Stack
- Utilizing React.js, Next.js, and Angentic grooming.

## Requirements
- Node.js 20.19+ (use the same Node major version locally and in CI)
- npm

## Install and run
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Cloudflare
This project is configured for the OpenNext Cloudflare adapter:
```bash
npm run preview
npm run deploy
```
Authenticate Wrangler when prompted. The `deploy` script builds the Next.js app with OpenNext and deploys the Worker.

For Cloudflare's Git integration, use the OpenNext Cloudflare build/deploy instructions for your adapter version. Do not use the old `next build` + `wrangler deploy` combination: OpenNext must generate `.open-next/worker.js` first.

## Important for an existing repository
This is a standalone starter project. To add the trainer to an existing Next.js app, copy:
- `app/page.tsx`
- `app/globals.css` (merge styles if your app already has a global stylesheet)

Keep your existing `package.json`, lockfile, Next.js config, OpenNext config, Wrangler config, and Cloudflare bindings unless you intentionally want to replace them. In particular, do not overwrite a working dependency lockfile just to add this page.

## Features
- Adjustable cut-angle and shot-distance controls
- Far-corner, side-pocket, and near-corner target selection
- Canvas-rendered cue ball, object ball, ghost-ball marker, and shot guides
- Hide/show guide lines and random practice setup
- Short knowledge-check quiz

## Accuracy note
The table is a teaching diagram, not a full physics simulation. The angle control changes an illustrative layout; it does not calculate collision physics, throw, spin, rail rebound, or exact cue-ball position.
