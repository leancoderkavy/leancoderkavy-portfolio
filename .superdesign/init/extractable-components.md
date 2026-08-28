# Extractable Components

## SiteHeader
- Source: `src/components/Portfolio.tsx`
- Category: layout
- Description: Responsive brand navigation with compact scroll state and contact CTA.
- Extractable props: `compact`, `menuOpen`, `activeItem`
- Hardcoded: brand wordmark, four navigation labels, Lucide icons, CSS classes.

## HeroSection
- Source: `src/components/Portfolio.tsx`
- Category: layout
- Description: Full-viewport cinematic introduction with 3D system scene and two CTAs.
- Extractable props: `motionOff`, `sceneActive`
- Hardcoded: headline, description, GitHub URL, scroll cue.

## FeaturedProjectStage
- Source: `src/components/Portfolio.tsx`
- Category: basic
- Description: Six-item tab selector paired with project copy, proof, links, and visual world.
- Extractable props: `selectedProject`
- Hardcoded: data comes from `featuredProjects`, numbering and button labels.

## ProjectVisual
- Source: `src/components/ProjectVisual.tsx`
- Category: basic
- Description: Project-dependent media, agent, market, or native CSS illustration.
- Extractable props: `project`
- Hardcoded: node labels, timeline blocks, candle values, device chrome.

## CareerTimeline
- Source: `src/components/Portfolio.tsx`
- Category: basic
- Description: Horizontal-to-stacked technical career history timeline.
- Extractable props: none; entries come from `career`.
- Hardcoded: timeline node architecture motif.

## ContactFooter
- Source: `src/components/Portfolio.tsx`
- Category: layout
- Description: Large closing statement, social links, copyright, and back-to-top action.
- Extractable props: none.
- Hardcoded: GitHub, LinkedIn, email, and closing copy.
