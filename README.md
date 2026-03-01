# MettoGeh ⛅

**Cinematic Weather — Engineered by [codinggeh.com](https://codinggeh.com)**

A cinematic weather web application built with **SvelteKit** and the **Open-Meteo API** (zero API key required). Features dynamic weather-reactive backgrounds, glassmorphism bento widgets, and fluid number morphing animations.

## Live Demo

🌐 [mettogeh.codinggeh.com](https://mettogeh.codinggeh.com)

## Tech Stack

- **Framework:** SvelteKit + TypeScript (100% strict)
- **Styling:** Tailwind CSS v4 with CSS variables
- **Animations:** GSAP + Svelte tweened stores
- **Weather API:** [Open-Meteo](https://open-meteo.com) (keyless, free)
- **Hosting:** Netlify
- **Adapter:** @sveltejs/adapter-netlify

## Features

- 🌦️ **Dynamic Weather Backgrounds** — Gradient backgrounds, rain/snow particles, and atmospheric effects that react to live weather data
- 🔢 **Fluid Number Morphing** — Temperature and stats animate with slot-machine-like transitions via tweened stores
- 🧊 **Extreme Glassmorphism** — Floating bento box widgets with `backdrop-blur-3xl` for that premium iOS aesthetic
- 🎬 **GSAP Stagger Animations** — Widgets fade-in from the bottom with staggered timing on load and city switch
- 🔍 **City Search** — Real-time geocoding search with autocomplete via Open-Meteo Geocoding API
- 📊 **7-Day + Hourly Forecasts** — Comprehensive weather data with temperature bars, precipitation, UV index, wind compass
- 🏆 **SEO Optimized** — JSON-LD schema, dynamic meta tags, Open Graph, Twitter cards

## Getting Started

```bash
npm install
npm run dev
```

No `.env` file needed — the Open-Meteo API requires no authentication.

## Build

```bash
npm run build
npm run preview
```

## Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start development server     |
| `npm run build`   | Build for production         |
| `npm run preview` | Preview production build     |
| `npm run check`   | Type-check with svelte-check |
| `npm run lint`    | Lint with ESLint             |
| `npm run format`  | Format with Prettier         |

## Disclaimer

This is a non-commercial portfolio project. Weather data is provided by the [Open-Meteo API](https://open-meteo.com) and should not be used for critical weather decisions. See the [Disclaimer page](https://mettogeh.codinggeh.com/disclaimer) for full details.

## Developer

Built by **[codinggeh.com](https://codinggeh.com)**

- [GitHub](https://github.com/codinggeh/metto-geh)

---

MIT License
