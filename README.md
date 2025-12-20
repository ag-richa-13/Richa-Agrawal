# Game Dev Nexus

Portfolio site for **Richa Agrawal**, focused on Unity game development, multiplayer systems, and full‑stack web projects.

## Tech stack

- Vite
- React + TypeScript
- Tailwind CSS
- shadcn/ui
- React Three Fiber + Drei

## Getting started

Make sure you have Node.js and npm installed.

```sh
npm install
npm run dev
```

The app will start on `http://localhost:5173` by default.

## Scripts

- `npm run dev` – start the development server
- `npm run build` – create a production build
- `npm run preview` – preview the production build locally
- `npm run lint` – run ESLint on the project

## Project structure

- `src/pages` – top‑level pages (`Index.tsx`, `NotFound.tsx`)
- `src/components` – UI and section components (Hero, About, Projects, Skills, Contact, etc.)
- `src/components/ui` – reusable shadcn/ui primitives
- `src/hooks` – shared hooks like `use-toast`

## Deploying

You can deploy the built `dist` folder to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).
