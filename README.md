# BinBuddy MVP

Mobile-first waste collection and cleaning request platform for Desa Mentari 2, Blocks 9 and 10.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://127.0.0.1:4173`.

## Acceptance demo

Use the role selector in the top-right corner:

1. **Resident** — create a request, review it, and track its status.
2. **Management** — open Requests, confirm pending requests, and assign them to Crew A.
3. **Service crew** — confirm arrival, start assigned services, and mark them complete. Residents see the same status changes in a six-step request timeline.

Demo state is stored in browser `localStorage`. Management can restore the seed dataset with **Reset demo data**.

## Architecture

- React + TypeScript + Vite
- Responsive PWA shell with offline caching
- English and Bahasa Melayu interface
- `BinBuddyService` boundary for booking persistence
- `ProviderAdapter` boundary reserved for the future cleaning/waste provider API
- `demoService` and `demoProviderAdapter` provide deterministic acceptance data without an external API

The production path is to replace `demoService` with a Supabase implementation and `demoProviderAdapter` with the approved provider integration. UI workflows and domain types do not need to change.

## Accessibility

The current release targets WCAG 2.2 AA fundamentals and includes:

- Skip-to-content navigation and strong keyboard focus indicators
- Semantic form groups, accessible validation, and live status announcements
- Larger-text and high-contrast display preferences
- Screen-reader-friendly request progress and controls
- Proxy booking for another resident
- Doorstep collection, item-moving help, and call-on-arrival options

## Roll back

The stable pre-accessibility release is preserved as Git tag `v0.1.0-mvp`.

```powershell
git switch --detach v0.1.0-mvp
```

To return to the latest release:

```powershell
git switch main
```

## Quality checks

```powershell
npm run lint
npm run build
```
