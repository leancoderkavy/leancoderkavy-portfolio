# Portfolio design direction

## Systems atlas

This portfolio presents Kavy Rattana as a staff engineer and toolmaker. Its job is to make real projects and experience easy to scan, then give visitors a clear path to the source code or a conversation.

- Palette: paper `#e9e9e3`, navy `#101d30`, cobalt `#365fcd`, signal orange `#ff714f`, slate `#6e7782`.
- Type: Archivo for the main voice, Georgia italic for a restrained editorial accent, IBM Plex Mono for wayfinding and technical labels.
- Layout: split hero, spacious introduction, six project cards, chronological career record, direct contact ending.
- Signature: a “field note” art panel beside the opening statement. The image is an original local FLUX.2 Klein 4B generation through Ollama 0.32.5. It is conceptual art, not an illustration of an actual project.
- Behavior: direct anchor navigation and project links, visible keyboard focus, reduced motion support, mobile layout without horizontal overflow.

## Local art generation

The hero asset is `public/generated/systems-atlas-hero.png`. It was generated locally with `x/flux2-klein:latest` (the 4B model) through the official Ollama 0.32.5 runner. New variants can be made with `scripts/generate-portfolio-art.sh "your prompt"`. That script uses port 11435 so the newer Ollama app on port 11434 is unaffected.
