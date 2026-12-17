"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { career, featuredProjects } from "@/data/projects";

export function KosmosCommandPortfolio() {
  const heroRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, {
    damping: 28,
    stiffness: 140,
    mass: 0.3,
  });
  const figureY = useTransform(progress, [0, 1], ["0%", "12%"]);
  const figureScale = useTransform(progress, [0, 1], [1, 1.08]);
  const copyY = useTransform(progress, [0, 1], ["0%", "-18%"]);
  const copyOpacity = useTransform(progress, [0, 0.72, 1], [1, 1, 0]);

  return (
    <main className="command-portfolio" id="home">
      <nav className="command-nav" aria-label="Primary navigation">
        <a className="command-nav__brand" href="#home">KAVY RATTANA</a>
        <div>
          <a href="#work">Work</a>
          <a href="#record">Experience</a>
          <a className="command-nav__talk" href="mailto:hello@kavyrattana.com">
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>

      <section className="command-hero" ref={heroRef} aria-labelledby="command-title">
        <div className="command-hero__void" aria-hidden="true" />
        <div className="command-hero__rails" aria-hidden="true" />
        <motion.div
          className="command-hero__figure"
          style={reduceMotion ? undefined : { y: figureY, scale: figureScale }}
        >
          <Image
            src="/game-art/kos-mos-command-portrait-v2.png"
            alt="White and cobalt armored KOS-MOS standing in a blue-lit spacecraft corridor"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 70vw"
          />
        </motion.div>
        <div className="command-hero__shade" aria-hidden="true" />
        <motion.div
          className="command-hero__copy"
          style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          <h1 id="command-title">I build<br />systems that<br />move.</h1>
          <p>AI tooling, creative automation, and native applications for work that needs to move.</p>
          <a className="command-button" href="#work">
            Explore selected work <ArrowDown size={17} />
          </a>
        </motion.div>
        <span className="command-hero__scroll" aria-hidden="true">SCROLL TO ENTER</span>
      </section>

      <section className="command-work" id="work" aria-labelledby="work-title">
        <div className="command-work__image" aria-hidden="true">
          <Image src="/game-art/kos-mos-command-work-v2.png" alt="" fill sizes="100vw" />
        </div>
        <div className="command-work__shade" aria-hidden="true" />
        <div className="command-work__inner">
          <motion.div
            className="command-work__intro"
            initial={false}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span>SELECTED SYSTEMS</span>
            <h2 id="work-title">Projects built for the moment work gets real.</h2>
          </motion.div>
          <ol className="command-projects">
            {featuredProjects.map((project, index) => (
              <motion.li
                key={project.name}
                initial={false}
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: index * 0.045, ease: [0.16, 1, 0.3, 1] }}
              >
                <a href={project.href} target="_blank" rel="noreferrer">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{project.name}</strong>
                    <p>{project.short}</p>
                  </div>
                  <small>{project.proof}</small>
                  <ArrowUpRight size={19} />
                </a>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="command-record" id="record" aria-labelledby="record-title">
        <div className="command-record__glow" aria-hidden="true" />
        <motion.div
          className="command-record__heading"
          initial={false}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>CAREER RECORD</span>
          <h2 id="record-title">Fifteen years<br />of systems<br />with range.</h2>
          <p>Product and engineering leadership across AI, media, native applications, and web platforms.</p>
        </motion.div>
        <ol className="command-roles">
          {career.map((role, index) => (
            <li key={`${role.company}-${role.role}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{role.company}</strong>
              <p>{role.role}</p>
              <time>{role.years}</time>
            </li>
          ))}
        </ol>
      </section>

      <footer className="command-contact">
        <div className="command-contact__line" aria-hidden="true" />
        <span>READY WHEN YOU ARE</span>
        <h2>Let&apos;s build the next system.</h2>
        <div>
          <a className="command-button command-button--solid" href="mailto:hello@kavyrattana.com">
            Start a conversation <ArrowUpRight size={17} />
          </a>
          <a className="command-contact__github" href="https://github.com/leancoderkavy" target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub
          </a>
        </div>
      </footer>
    </main>
  );
}
