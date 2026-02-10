# Spectrum — DIS 2026 Interactivity Prototype

Spectrum is an interactive web prototype built for the DIS 2026 conference submission. It demonstrates **interactional asymmetry** in government service encounters by letting participants experience a conversation from three perspectives:

1. **Client Station** — A constrained interface where the service seeker communicates via word banks, pre-written scripts, quick actions, or (buried) free text.
2. **Officer Station** — A full-featured interface where the service officer types freely and has access to AI-powered clarifications, a policy knowledge base, and client profile data.
3. **Reflection Station** — A staged reveal that exposes the power imbalance: how messages were composed, what tools each side had, and what information was invisible to the client.

## Architecture

```
src/
├── components/stations/   # ClientStation, OfficerStation, ReflectionStation
├── data/constants.ts      # Word banks, scripts, quick actions, resources, AI clarifications
├── stores/                # Zustand store (messages, connection, client info, navigation)
├── types/index.ts         # Shared TypeScript interfaces and type aliases
├── utils/time.ts          # Shared timestamp formatting
├── App.tsx                # Root component with home screen and station routing
└── main.tsx               # Entry point
```

All three stations share a single Zustand store so messages sent from the Client appear in real-time on the Officer and Reflection views.

## Development

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # TypeScript check + production build
npm run lint     # Run ESLint
```

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for build tooling
- **Zustand** for state management
- **DM Sans** + **Instrument Serif** (Google Fonts)
