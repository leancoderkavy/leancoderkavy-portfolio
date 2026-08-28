"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollDirector() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-atmosphere]").forEach((section) => {
        gsap.fromTo(section, {
          "--section-drift": "-90px",
          "--section-glow": "0.08",
        }, {
          "--section-drift": "90px",
          "--section-glow": "0.2",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.75,
          },
        });
      });
    });
    return () => context.revert();
  }, []);

  return null;
}
