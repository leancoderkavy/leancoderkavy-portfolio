"use client";

import { useEffect, useRef } from "react";

type WorldVariant = "systems" | "archive" | "career" | "strength" | "portal";

export function SectionWorld({
  variant,
  activeIndex = 0,
  active = false,
}: {
  variant: WorldVariant;
  activeIndex?: number;
  active?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0, scroll: 0 });
  const current = useRef({ x: 0, y: 0, scroll: 0 });

  useEffect(() => {
    if (!active || !rootRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    let frame = 0;

    const updatePointer = (event: PointerEvent) => {
      target.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      target.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const updateScroll = () => {
      const section = root.parentElement;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const travel = rect.height + window.innerHeight;
      target.current.scroll = Math.max(-1, Math.min(1, ((-rect.top + window.innerHeight) / travel - 0.5) * 2));
    };
    const render = () => {
      current.current.x += (target.current.x - current.current.x) * 0.055;
      current.current.y += (target.current.y - current.current.y) * 0.055;
      current.current.scroll += (target.current.scroll - current.current.scroll) * 0.045;

      root.style.setProperty("--camera-bg-x", `${(current.current.x * -12).toFixed(2)}px`);
      root.style.setProperty("--camera-bg-y", `${(current.current.y * -8 + current.current.scroll * 18).toFixed(2)}px`);
      root.style.setProperty("--camera-mid-x", `${(current.current.x * 18).toFixed(2)}px`);
      root.style.setProperty("--camera-mid-y", `${(current.current.y * 12 + current.current.scroll * -26).toFixed(2)}px`);
      root.style.setProperty("--camera-near-x", `${(current.current.x * 30).toFixed(2)}px`);
      root.style.setProperty("--camera-near-y", `${(current.current.y * 20 + current.current.scroll * -46).toFixed(2)}px`);
      root.style.setProperty("--camera-tilt-x", `${(current.current.y * -1.2).toFixed(3)}deg`);
      root.style.setProperty("--camera-tilt-y", `${(current.current.x * 1.8).toFixed(3)}deg`);
      frame = requestAnimationFrame(render);
    };

    updateScroll();
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("scroll", updateScroll);
    };
  }, [active]);

  return (
    <div
      ref={rootRef}
      className={`section-world section-world--${variant}${active ? " is-visible" : ""}`}
      data-active={activeIndex}
      aria-hidden="true"
    >
      <div className="section-world__image" />
      <div className="section-world__atmosphere" />
      <div className="section-world__foreground" />

      <div className="world-camera">
        {variant === "systems" && (
          <div className="systems-detail world-detail">
          <svg viewBox="0 0 1000 520" preserveAspectRatio="none">
            <path d="M420 430 C520 390 540 265 630 260 S760 135 940 145" />
            <path d="M450 470 C580 420 650 410 720 330 S820 250 980 248" />
          </svg>
          <div className="systems-conduit" />
          {Array.from({ length: 6 }, (_, index) => (
            <i
              key={index}
              className={index === activeIndex ? "is-active" : ""}
              style={{ "--bay": index } as React.CSSProperties}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
            </i>
          ))}
          </div>
        )}

        {variant === "archive" && (
          <div className="archive-detail world-detail">
          <div className="archive-rail archive-rail--one" />
          <div className="archive-rail archive-rail--two" />
          {Array.from({ length: 18 }, (_, index) => (
            <i
              key={index}
              style={{
                "--capsule": index,
                "--delay": `${-(index % 7) * 0.72}s`,
              } as React.CSSProperties}
            />
          ))}
          </div>
        )}

        {variant === "career" && (
          <div className="career-detail world-detail">
          <svg viewBox="0 0 1000 500" preserveAspectRatio="none">
            <path d="M20 430 C210 410 260 345 420 350 S620 250 720 245 S860 120 990 125" />
          </svg>
          {Array.from({ length: 7 }, (_, index) => (
            <i key={index} style={{ "--station": index } as React.CSSProperties}>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </i>
          ))}
          <div className="career-shuttle" />
          </div>
        )}

        {variant === "strength" && (
          <div className="strength-detail world-detail">
          <div className="strength-scan">
            <i /><i /><i />
          </div>
          <div className="strength-axis" />
          </div>
        )}

        {variant === "portal" && (
          <div className="portal-detail world-detail">
          <div className="portal-ring"><i /><i /><i /></div>
          <div className="portal-rays" />
          </div>
        )}
      </div>
    </div>
  );
}
