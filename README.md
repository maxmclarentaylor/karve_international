# Corran requirements triage

A desktop board for moving technology requirements through New, Regional review, Assessed, and Closed.

Requirements are loaded from `src/data/requirements.json` by `GET /api/requirements`. The board is `src/components/triage-board.tsx`, rendered from `src/app/page.tsx`.

## Setup

Use Node.js 24.15 or later, then:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tests

```bash
npm test
```

`npm run test:watch` reruns them while you edit.
