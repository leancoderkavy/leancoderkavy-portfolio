# Kavy Rattana Portfolio Design System

## Product context

A personal portfolio for a Los Angeles–based staff engineer and open-source toolmaker.
The page must quickly communicate seniority, systems thinking, technical range, and a
distinctive maker identity. Primary jobs: understand Kavy's positioning, explore flagship
projects, verify technical proof, scan career history, and open a contact channel.

## Visual direction

Create a playful explorable 3D world, not a dashboard, terminal, or conventional developer
portfolio. The experience should feel like entering a charming miniature universe built by
an engineer: tactile objects, surprising scale, environmental storytelling, and clear spatial
navigation. Each flagship project becomes a distinct place or machine in the world. Preserve
professional clarity through strong hierarchy and concise copy, but allow warmth, curiosity,
humor, and delight. Avoid generic cyberpunk grids, fake system labels, dense technical panels,
all-uppercase headlines, and neon-dashboard clichés.

## Tokens

- Background: ink `#05070a`; secondary ink `#090d12`; panels `#0e1319`.
- Text: bone `#f2f2ed`; secondary `#8f98a3`.
- Borders: `#293039`.
- Primary signal: acid `#c7ff4a`.
- Secondary spatial accent: violet `#7867b8`.
- Display/body: Archivo.
- Technical labels and metadata: IBM Plex Mono.
- Page gutter: `clamp(22px, 3vw, 54px)`.
- Corners: mostly square or subtly rounded technical surfaces; use full pills only for
  compact status and action controls.

## Layout

- Desktop uses a cinematic viewport into the 3D world with a light, unobtrusive navigation
  layer rather than a heavy header or dashboard shell.
- The hero has one friendly, dominant positioning statement, primary work CTA, secondary
  GitHub CTA, and a 3D environment that communicates personality and project range.
- Featured work is the central portfolio experience. Project names remain directly
  selectable; selected content shows role/value, technical proof, outcome, source, and a
  bespoke visual world.
- Secondary projects should be visually quieter and faster to scan.
- Career history should read as a coherent progression, not a generic résumé table.
- Mobile must use a single strong reading column, 44px minimum controls, no horizontal
  overflow, and simplified animation density.

## Components

- Navigation: terse text links, acid contact action, strong current/hover states.
- Buttons: high-contrast acid primary; quiet bordered secondary; crisp icon alignment.
- Project selector: numbered technical tabs with obvious active state.
- Proof chips: monospace, compact, evidence-oriented.
- Section labels: uppercase monospace; section headlines in Archivo with tight tracking.
- Visual spaces: miniature architectural scenes, toy-like machines, floating islands, soft
  atmospheric depth, and readable diegetic labels. UI chrome stays minimal.

## Motion

- Motion must explain exploration: gentle camera travel, object reactions, small ambient
  loops, responsive pointer depth, and project transitions that move between locations.
- Avoid constant motion on important text and controls.
- Honor `prefers-reduced-motion` and the existing visible motion toggle.
- Mobile reduces particle count, WebGL resolution, parallax amplitude, and background layers.

## Content constraints

Keep the real identity, project names, career history, URLs, and positioning. Do not invent
clients, metrics, awards, testimonials, or employers. Improve the presentation and concise
supporting copy only when grounded in the existing content.
