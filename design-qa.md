# Design QA

- Source target: `/var/folders/gq/f8555lz177sg767nb3qvjhbr0000gp/T/codex-clipboard-539fc251-c6cc-4dd4-8a87-02c154a980b9.png`
- Prototype: `http://127.0.0.1:4173/`
- Capture: Codex in-app browser at 1440×900 and 390×844.

## Fidelity ledger

- Composition: hangar plate, foreground Gundam, left copy, and right systems rail match the source hierarchy.
- Typography: large three-line IBM Plex Mono headline matches the source's technical editorial character.
- Palette: near-black hangar, off-white type, muted gray support copy, and acid-lime interactions match.
- Navigation: source labels and spatial treatment are preserved and now target real sections.
- Controls: CTA and GitHub buttons match the square outlined treatment; ambiguous CTA renamed for accurate behavior.
- Interaction: CTA and scroll indicator reach `#work`; Work, Experience, and About navigation targets work.
- Projects: hero rail and downstream project rows open the project detail modal.
- Console: no browser errors observed.
- Build: lint, TypeScript, and production build pass.
- Responsive: 390px phone layout has no horizontal overflow; navigation, CTA, project list, and all four sections remain usable.
- Mobile page geometry: 390px content width / 390px scroll width, 4,671px total scroll journey.

## Intentional extensions

- Work, Experience, and About sections continue below the supplied first-screen reference so the page has a complete scroll journey.
- Work uses a sticky cinematic editing-system plate; Experience uses an industrial archive artifact; About closes on a full-screen builder-machine scene.
- Section headings, project rows, career entries, and art plates reveal on scroll, with a reduced-motion fallback.
- “Drive the prototype” is changed to “Explore selected work” because it now scrolls rather than launching an unexplained external site.

final result: passed
