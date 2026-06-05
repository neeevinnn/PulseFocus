# PulseFocus

PulseFocus is a BePresent-inspired screen time and focus control app. It lets users plan focus sessions, manage a distracting-app blocklist, track screen time, and earn rewards for staying focused.

Live app: [https://pulsefocus.vercel.app](https://pulsefocus.vercel.app)

## Features

- Focus timer with quick durations, pause/resume, completion rewards, and persisted session history
- Dashboard with screen-time trend, app usage, streak, coins, and schedule overview
- Blocklist controls for common distractions plus custom app/domain entries
- Reward shop with claimable rewards and coin balance
- Insights view with weekly focus history and suggested behavior changes
- Settings for daily goal, strict mode, notifications, and emergency override
- Fully client-side persistence through `localStorage`
- Responsive layout for desktop, tablet, and mobile

## Tech Stack

- React 18
- TypeScript
- Vite
- Vitest
- Lucide React icons

## Project Structure

```text
.
|-- ai-logs/
|-- docs/
|-- screenshots/
|-- src/
|   |-- components/
|   |-- data/
|   |-- hooks/
|   |-- lib/
|   |-- test/
|   |-- App.tsx
|   |-- main.tsx
|   `-- styles.css
|-- index.html
|-- package.json
|-- site.webmanifest
|-- tsconfig*.json
`-- vite.config.ts
```

## Scripts

```bash
npm install
npm run dev
npm run test
npm run build
```

## Verification

- `npm audit --audit-level=moderate`: 0 vulnerabilities
- `npm run test`: 4 tests passing
- `npm run build`: production build passing
- Browser verification: dashboard render, timer start/pause, blocklist add, reward claim, settings persistence after reload, desktop viewport, mobile viewport, production URL smoke test

## Screenshots

- [Desktop dashboard](./screenshots/dashboard-desktop-viewport.png)
- [Mobile dashboard](./screenshots/dashboard-mobile-viewport.png)

## Browser Limitation

This is a deployable web app, so it cannot enforce operating-system-level app blocking by itself. The blocklist and strict-mode flows model the user experience and state management that a browser extension, desktop agent, or mobile native wrapper would connect to for real enforcement.
