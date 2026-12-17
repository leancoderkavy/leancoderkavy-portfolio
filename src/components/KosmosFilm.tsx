"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github, MoveDown } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { career, featuredProjects } from "@/data/projects";

const chapters = [
  {
    id: "01",
    label: "ARRIVAL / CREATIVE SYSTEMS",
    title: "Build where the edit happens.",
    body: "AI tooling and creative automation designed for the speed of real production.",
    image: "/game-art/kos-mos-film-arrival-v1.png",
    projects: featuredProjects.slice(0, 2),
    side: "left",
  },
  {
    id: "02",
    label: "PASSAGE / PRODUCT INFRASTRUCTURE",
    title: "Make the hard part disappear.",
    body: "Developer tools, media systems, and product workflows with a ruthless bias for clarity.",
    image: "/game-art/kos-mos-film-corridor-v1.png",
    projects: featuredProjects.slice(2, 4),
    side: "right",
  },
  {
    id: "03",
    label: "ORBIT / PLATFORM RANGE",
    title: "Ship across every surface.",
    body: "From native experiences to utility layers, each system is built to hold up beyond the first launch.",
    image: "/game-art/kos-mos-film-orbit-v1.png",
    projects: featuredProjects.slice(4, 6),
    side: "left",
  },
] as const;

function ProjectCredits({
  projects,
}: {
  projects: (typeof featuredProjects)[number][];
}) {
  return (
    <ul className="film-project-credits" aria-label="Featured projects">
      {projects.map((project, index) => (
        <li key={project.name}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{project.name}</strong>
        </li>
      ))}
    </ul>
  );
}

export function KosmosFilm() {
  const heroRef = useRef<HTMLElement | null>(null);
  const sequenceRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const { scrollYProgress: rawSequenceProgress } = useScroll({
    target: sequenceRef,
    offset: ["start start", "end end"],
  });
  const sequenceProgress = useSpring(rawSequenceProgress, {
    damping: 30,
    stiffness: 120,
    mass: 0.3,
  });

  const heroImageY = useTransform(heroProgress, [0, 1], ["0%", "11%"]);
  const heroCopyY = useTransform(heroProgress, [0, 1], ["0%", "-24%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.72, 1], [1, 1, 0]);
  const heroScale = useTransform(heroProgress, [0, 1], [1.02, 1.13]);

  const firstOpacity = useTransform(sequenceProgress, [0, 0.08, 0.28, 0.38], [1, 1, 0, 0]);
  const secondOpacity = useTransform(sequenceProgress, [0.23, 0.36, 0.62, 0.72], [0, 1, 1, 0]);
  const thirdOpacity = useTransform(sequenceProgress, [0.57, 0.72, 1], [0, 1, 1]);
  const firstScale = useTransform(sequenceProgress, [0, 0.38], [1.02, 1.12]);
  const secondScale = useTransform(sequenceProgress, [0.24, 0.72], [1.08, 1]);
  const thirdScale = useTransform(sequenceProgress, [0.58, 1], [1.1, 1]);
  const firstCopyY = useTransform(sequenceProgress, [0, 0.36], ["5%", "-14%"]);
  const secondCopyY = useTransform(sequenceProgress, [0.28, 0.72], ["11%", "-10%"]);
  const thirdCopyY = useTransform(sequenceProgress, [0.6, 1], ["12%", "-8%"]);

  const sceneStyles = [
    { opacity: firstOpacity, scale: firstScale, copyY: firstCopyY },
    { opacity: secondOpacity, scale: secondScale, copyY: secondCopyY },
    { opacity: thirdOpacity, scale: thirdScale, copyY: thirdCopyY },
  ];

  return (
    <main className="kosmos-film" id="home">
      <nav className="kosmos-film__nav" aria-label="Primary navigation">
        <a className="kosmos-film__brand" href="#home">
          KAVY RATTANA <span>KOS-MOS / 01</span>
        </a>
        <div>
          <a href="#film">The film</a>
          <a href="#profile">Profile</a>
          <a className="kosmos-film__nav-cta" href="mailto:hello@kavyrattana.com">
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>

      <section className="film-hero" ref={heroRef} aria-labelledby="film-title">
        <motion.div
          className="film-hero__plate"
          style={reduceMotion ? undefined : { y: heroImageY, scale: heroScale }}
        >
          <Image
            src="/game-art/kos-mos-film-arrival-v1.png"
            alt="KOS-MOS in a monumental cobalt-lit spacecraft launch bay"
            fill
            priority
            sizes="100vw"
          />
        </motion.div>
        <div className="film-hero__shade" aria-hidden="true" />
        <div className="film-hero__grid" aria-hidden="true" />
        <motion.div
          className="film-hero__copy"
          style={reduceMotion ? undefined : { y: heroCopyY, opacity: heroOpacity }}
        >
          <span>FILM 01 / SYSTEMS IN MOTION</span>
          <h1 id="film-title">I build systems that move.</h1>
          <p>Staff engineer and creative toolmaker. AI, media, native, and web—built for the moment work gets real.</p>
          <a className="film-hero__action" href="#film">
            Enter the film <ArrowDown size={17} />
          </a>
        </motion.div>
        <div className="film-hero__scroll" aria-hidden="true"><MoveDown size={15} /> Scroll to begin</div>
      </section>

      <section className="film-sequence" id="film" ref={sequenceRef} aria-label="Portfolio film sequence">
        <div className="film-sequence__stage">
          <div className="film-sequence__grain" aria-hidden="true" />
          <div className="film-sequence__timeline" aria-hidden="true">
            <span>01</span><i /><span>02</span><i /><span>03</span>
          </div>
          {chapters.map((chapter, index) => {
            const style = sceneStyles[index];
            return (
              <motion.article
                className={`film-shot film-shot--${chapter.side}`}
                key={chapter.id}
                style={{ opacity: style.opacity }}
              >
                <motion.div
                  className="film-shot__plate"
                  style={reduceMotion ? undefined : { scale: style.scale }}
                >
                  <Image src={chapter.image} alt="" fill sizes="100vw" />
                </motion.div>
                <div className="film-shot__shade" aria-hidden="true" />
                <motion.div
                  className="film-shot__copy"
                  style={reduceMotion ? undefined : { y: style.copyY }}
                >
                  <span>{chapter.label}</span>
                  <p className="film-shot__number">{chapter.id}</p>
                  <h2>{chapter.title}</h2>
                  <p>{chapter.body}</p>
                  <ProjectCredits projects={[...chapter.projects]} />
                </motion.div>
              </motion.article>
            );
          })}
          <div className="film-sequence__scan" aria-hidden="true" />
        </div>
      </section>

      <section className="film-profile" id="profile" aria-labelledby="profile-title">
        <div className="film-profile__image" aria-hidden="true">
          <Image src="/game-art/kos-mos-film-orbit-v1.png" alt="" fill sizes="100vw" />
        </div>
        <div className="film-profile__shade" aria-hidden="true" />
        <div className="film-profile__copy">
          <span>TRANSMISSION / CAREER RECORD</span>
          <h2 id="profile-title">Fifteen years of systems with a point of view.</h2>
          <p>Engineering, product, media, and AI work for teams that care about how the final experience feels.</p>
          <div className="film-profile__roles">
            {career.slice(0, 5).map((role, index) => (
              <div key={`${role.company}-${role.role}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{role.company}</strong>
                <p>{role.role}</p>
                <time>{role.years}</time>
              </div>
            ))}
          </div>
          <div className="film-profile__actions">
            <a href="mailto:hello@kavyrattana.com">Start a new mission <ArrowUpRight size={17} /></a>
            <a href="https://github.com/leancoderkavy" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          </div>
        </div>
      </section>
    </main>
  );
}
