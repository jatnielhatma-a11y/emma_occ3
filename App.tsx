# Emma OCC v3.0

Emma OCC is your Personal Operations Control Center.

This version is a professional React + Vite + TypeScript foundation designed for Vercel deployment.

## Current capabilities

- Mobile-first PWA-ready interface
- Roster dashboard
- NS roster code reference
- Commute timeline
- Return trip outlook
- Risk simulator
- Email action center placeholder
- Weather placeholder
- Integration roadmap
- Clean folder structure for future API integrations

## Deploy on Vercel

1. Unzip this package.
2. Upload the folder `emma_occ_v3` to Vercel.
3. Use these settings:
   - Framework: Vite
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.
5. Open the Vercel URL on iPhone Safari.
6. Tap Share > Add to Home Screen.

## Folder structure

```text
src/
  app/
  components/
  data/
  integrations/
    calendar/
    gmail/
    ns/
    notifications/
    weather/
  lib/
  pages/
  styles/
```

## Roadmap

- v3.1: Google Calendar live roster
- v3.2: Gmail actionable email center
- v3.3: NS live train and disruption engine
- v3.4: Weather risk engine
- v3.5: Analytics
- v4.0: AI Copilot / voice operations assistant

## Important

This version uses mock/static operational data. Live API keys and backend logic must be added in later versions.
