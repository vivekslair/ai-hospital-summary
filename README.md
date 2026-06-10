# AI Discharge Summary Assistant

A React + TypeScript + Tailwind CSS prototype for hospitals to generate AI-assisted discharge summaries from mock EMR/EHR data replicated from HIS into MongoDB.

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite, usually:

```text
http://localhost:5173/
```

## Build

```bash
npm run build
```

## Railway

Railway should use:

```bash
npm run build
npm run start
```

The start script binds Vite preview to Railway's `$PORT`.
The production start script serves the built `dist/` folder with a small Node server and listens on Railway's `$PORT`.
