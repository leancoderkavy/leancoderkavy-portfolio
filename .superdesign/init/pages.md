# Page Dependency Trees

## / (Home)

Entry: `src/app/page.tsx`

Dependencies:

- `src/components/Portfolio.tsx`
  - `src/components/ProjectVisual.tsx`
    - `src/data/projects.ts`
  - `src/components/SystemScene.tsx`
  - `src/data/projects.ts`
- `src/app/layout.tsx`
  - `src/app/globals.css`

Actual render branch: `Portfolio` returns one continuous page. The hero always renders
the headline and calls to action; its WebGL world is dynamically imported and replaced
by a still fallback when motion is disabled or the hero is outside the viewport. The
featured work section changes `project` based on the active tab. Mobile navigation is
controlled by `menuOpen`.
