# PulseAnime Library · prototype

> **Archived prototype.** An early mock-up of a sketch library for PulseAnime, my real-time audio-reactive
> visualisation project ([live demo](https://pulse-anime-demo.vercel.app/)). It is kept as a record and is no longer
> developed.

<picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/screenshot-dark.webp"><img src=".github/assets/screenshot-light.webp" alt="PulseAnime sketch library prototype"></picture>

The idea was a catalogue of visual scenes (shaders, particles, 2D and 3D sketches) that could be browsed, filtered
and previewed before being plugged into PulseAnime.

## What the prototype does

- A library page with filters (2D, 3D, particles, shader), a search field and scene cards.
- A full-screen preview of a scene rendered live with p5.js in WebGL mode.
- The catalogue is **mock data** with a single entry, `Shaders_0417_2024`, credited to its author
  SamuelYAN; its shader here is a simplified placeholder.

## Run it

```bash
npm install
npx vite        # http://localhost:5173
```

Stack: React 19, TypeScript, Vite, p5.js (react-p5), lucide-react.

<details>
<summary>🇫🇷 En bref</summary>

Prototype archivé d'une bibliothèque de scènes visuelles pour PulseAnime, mon projet de visualisation audio-réactive
en temps réel. Page de catalogue avec filtres, recherche et aperçu en direct d'une scène p5.js. Les données sont
fictives : une seule scène, créditée à son auteur.

</details>
