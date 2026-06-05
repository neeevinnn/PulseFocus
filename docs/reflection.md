# Reflection

## What was easy

The product shape was clear: a useful BePresent-style clone needs a timer, blocklist, screen-time insight, streaks, and rewards. React with local state was a good fit for building the full demo quickly while keeping the app deployable as a static site.

## What was difficult

True app blocking cannot be implemented by a normal hosted web app. I handled that by building the full management workflow, strict-mode state, and blocklist logic while documenting the integration boundary for a native agent, browser extension, or mobile wrapper.

## What I learned

The best version of a focus app needs to avoid turning into another dashboard to obsess over. The UI therefore keeps the most important action near the top: start a focus session, protect it with a blocklist, and show rewards only as lightweight reinforcement.

## AI workflow note

Image generation was attempted for a design concept, but the image tool returned a rate-limit error. I continued with a written design system and verified the actual implementation through tests, build checks, and browser inspection.

## Deployment note

The app was deployed to Vercel at https://pulsefocus.vercel.app. GitHub push is ready once a public repository remote is available.
