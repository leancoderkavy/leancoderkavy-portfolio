# Theme

## Compact token summary

- Framework: Next.js 16, React 19, Tailwind CSS 4 through PostCSS.
- Component system: custom React and CSS; Lucide icons.
- Palette: ink `#05070a`, ink-2 `#090d12`, surface `#0e1319`, bone `#f2f2ed`,
  muted `#8f98a3`, line `#293039`, acid `#c7ff4a`, violet `#7867b8`.
- Fonts: Archivo for display/body; IBM Plex Mono for labels, indices, and metadata.
- Gutters: `clamp(22px, 3vw, 54px)`.
- Geometry: sharp technical panels with selective 1px borders; pill buttons and compact
  status tags; large cinematic sections.
- Motion: WebGL hero, parallax, scan line, drifting perspective grid, staggered reveals,
  project-world animation. Global reduced-motion mode and explicit motion toggle.
- Breakpoints: 1050px, 780px, 480px.
- Focus: 2px acid outline with 5px offset.

## Tailwind theme and global root

```css
@import "tailwindcss";

@theme inline {
  --color-ink: #05070a;
  --color-bone: #f2f2ed;
  --color-acid: #c7ff4a;
  --color-violet: #7867b8;
  --font-sans: "Archivo", "Archivo Fallback", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", "IBM Plex Mono Fallback", ui-monospace, monospace;
}

:root {
  color-scheme: dark;
  --ink: #05070a;
  --ink-2: #090d12;
  --surface: #0e1319;
  --bone: #f2f2ed;
  --muted: #8f98a3;
  --line: #293039;
  --acid: #c7ff4a;
  --violet: #7867b8;
  --gutter: clamp(22px, 3vw, 54px);
  --display: var(--font-archivo), "Archivo", sans-serif;
  --mono: var(--font-plex-mono), "IBM Plex Mono", monospace;
  font-family: var(--display);
  background: var(--ink);
  color: var(--bone);
}
```

## PostCSS

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

The complete production stylesheet is `src/app/globals.css` (1,639 lines). For design
generation use its token block at lines 1–31 plus the actual render source rather than
passing the oversized stylesheet whole.
