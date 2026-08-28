# Shared UI Components

The portfolio uses custom React components rather than a component library.

## ProjectVisual

- Path: `src/components/ProjectVisual.tsx`
- Purpose: Switchable CSS-rendered visual world for each featured project.
- Props: `project: Project`

```tsx
import type { Project } from "../data/projects";

export function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className={`project-visual project-visual--${project.mode}`} aria-hidden="true">
      <div className="world-grid" />
      {project.mode === "media" && (
        <>
          <div className="media-hub"><span>AI</span><small>EDITORIAL CORE</small></div>
          <div className="tool-node node-a">TRANSCRIPT</div>
          <div className="tool-node node-b">SCENE DETECT</div>
          <div className="tool-node node-c">AUTO REFRAME</div>
          <div className="tool-node node-d">EXPORT</div>
          <div className="timeline-model">
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ "--i": i } as React.CSSProperties} />
            ))}
            <b />
          </div>
        </>
      )}
      {project.mode === "agent" && (
        <div className="agent-model">
          {["MEMORY", "BROWSER", "CODE", "CALENDAR", "MESSAGES", "TOOLS"].map((label, i) => (
            <div className="agent-node" key={label} style={{ "--i": i } as React.CSSProperties}>
              <span>{label}</span>
            </div>
          ))}
          <div className="agent-core">M</div>
        </div>
      )}
      {project.mode === "market" && (
        <div className="market-model">
          <div className="candles">
            {[38, 56, 44, 76, 58, 92, 72, 110, 84, 122, 104, 138].map((h, i) => (
              <i key={i} style={{ height: h, "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <div className="market-axis">STOCKS / OPTIONS / CRYPTO</div>
        </div>
      )}
      {project.mode === "native" && (
        <div className="native-model">
          <div className="phone-shell"><div className="phone-code"><i /><i /><i /><i /><i /></div></div>
          <div className="laptop-shell"><div className="laptop-screen"><i /><i /><i /></div></div>
          <span className="sync-line">SYNC</span>
        </div>
      )}
    </div>
  );
}
```

## AmbientBackdrop

- Path: `src/components/Portfolio.tsx`
- Purpose: Persistent decorative grid, beams, scan line, and grain layers.

```tsx
function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-grid" />
      <div className="ambient-beam ambient-beam--a" />
      <div className="ambient-beam ambient-beam--b" />
      <div className="ambient-scan" />
      <div className="ambient-noise" />
    </div>
  );
}
```

## SystemScene

- Path: `src/components/SystemScene.tsx`
- Purpose: Client-only React Three Fiber hero scene with a floating editing timeline and connected node graph.
- Public props: none.
- Full implementation remains in the source file; it is visual rather than a reusable DOM primitive.
