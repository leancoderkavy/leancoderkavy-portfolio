"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { type CSSProperties, type ReactNode, useRef } from "react";

type Tone = "acid" | "amber" | "plasma" | "ice";

type Particle = {
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  depth: number;
  kind: "dot" | "spark" | "line";
};

const particles: Particle[] = Array.from({ length: 34 }, (_, index) => {
  const seed = (index * 47 + 19) % 101;
  const lane = (index * 29 + 7) % 97;

  return {
    left: seed,
    top: lane,
    size: index % 7 === 0 ? 5 : index % 4 === 0 ? 3 : 2,
    delay: -((index * 0.73) % 8),
    duration: 4.6 + ((index * 0.43) % 4.7),
    depth: 12 + ((index * 17) % 88),
    kind: index % 8 === 0 ? "line" : index % 3 === 0 ? "spark" : "dot",
  };
});

function particleStyle(particle: Particle): CSSProperties {
  return {
    left: `${particle.left}%`,
    top: `${particle.top}%`,
    width: `${particle.size}px`,
    height: `${particle.size}px`,
    animationDelay: `${particle.delay}s`,
    animationDuration: `${particle.duration}s`,
    "--particle-depth": `${particle.depth}px`,
  } as CSSProperties;
}

export function GundamParticleField({
  tone = "acid",
  className = "",
}: {
  tone?: Tone;
  className?: string;
}) {
  return (
    <div className={`gundam-particle-field gundam-particle-field--${tone} ${className}`} aria-hidden="true">
      <div className="gundam-particle-field__plane gundam-particle-field__plane--far" />
      <div className="gundam-particle-field__plane gundam-particle-field__plane--near" />
      <div className="gundam-particle-field__orbital" />
      {particles.map((particle, index) => (
        <i
          className={`gundam-particle gundam-particle--${particle.kind}`}
          key={index}
          style={particleStyle(particle)}
        />
      ))}
    </div>
  );
}

export function GundamFrame({
  className,
  media,
  children,
  tone = "acid",
  particles: includeParticles = true,
  foreground = media,
}: {
  className: string;
  media: ReactNode;
  children?: ReactNode;
  tone?: Tone;
  particles?: boolean;
  foreground?: ReactNode;
}) {
  const frameRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const rearY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [-24, 0, 28]), {
    stiffness: 70,
    damping: 22,
    mass: 0.42,
  });
  const rearScale = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.025, 1.08]), {
    stiffness: 70,
    damping: 22,
    mass: 0.42,
  });
  const subjectY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [-76, 0, 82]), {
    stiffness: 72,
    damping: 20,
    mass: 0.38,
  });
  const subjectScale = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [1.19, 1.07, 1.2]), {
    stiffness: 72,
    damping: 20,
    mass: 0.38,
  });
  const subjectRotateY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 8]), {
    stiffness: 72,
    damping: 20,
    mass: 0.38,
  });
  const deckY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [68, 0, -74]), {
    stiffness: 68,
    damping: 20,
    mass: 0.36,
  });
  const deckRotateX = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [76, 67, 58]), {
    stiffness: 68,
    damping: 20,
    mass: 0.36,
  });

  return (
    <motion.figure
      ref={frameRef}
      className={`${className} gundam-frame gundam-frame--${tone}`}
      initial={reduceMotion ? false : { opacity: 0.7, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="gundam-frame__media gundam-frame__media--rear"
        style={reduceMotion ? undefined : { y: rearY, scale: rearScale }}
      >
        {media}
      </motion.div>
      <motion.div
        className="gundam-frame__media gundam-frame__media--subject"
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: subjectY, scale: subjectScale, rotateY: subjectRotateY }}
      >
        {foreground}
      </motion.div>
      <motion.div
        className="gundam-frame__deck"
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: deckY, rotateX: deckRotateX }}
      >
        <i />
        <i />
        <i />
      </motion.div>
      {includeParticles ? <GundamParticleField tone={tone} /> : null}
      <motion.div
        className="gundam-frame__reveal"
        initial={reduceMotion ? false : { scaleY: 0.12 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 1.1, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
      />
      <span className="gundam-frame__crosshair" aria-hidden="true" />
      {children}
    </motion.figure>
  );
}
