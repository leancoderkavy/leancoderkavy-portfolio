import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Github, Mail } from "lucide-react";
import { career, featuredProjects } from "@/data/projects";

const focus = ["AI agents", "Creative automation", "Native software", "Developer tools"];

export function AtlasPortfolio() {
  return <main className="atlas" id="top">
    <a className="atlas-skip" href="#work">Skip to work</a>
    <header className="atlas-nav">
      <a className="atlas-mark" href="#top" aria-label="Kavy Rattana, back to top"><span>KR<span className="atlas-mark__dot">.</span></span><small>Independent engineer<br />&amp; toolmaker</small></a>
      <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a></nav>
      <a className="atlas-nav__contact" href="mailto:hello@kavyrattana.com">Let&apos;s talk <ArrowUpRight size={17} /></a>
    </header>

    <section className="atlas-hero" aria-labelledby="hero-title">
      <div className="atlas-hero__copy">
        <p className="atlas-eyebrow"><span className="atlas-live" /> LOS ANGELES · ENGINEER &amp; TOOLMAKER</p>
        <h1 id="hero-title">I make<br /><em>complex</em><br />things work.</h1>
        <p className="atlas-hero__dek">I&apos;m Kavy Rattana, a staff engineer building useful bridges between people, software, and the tools they depend on.</p>
        <div className="atlas-hero__actions"><a className="atlas-button atlas-button--dark" href="#work">Explore the work <ArrowDownRight size={19} /></a><a className="atlas-text-link" href="https://github.com/leancoderkavy" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={17} /></a></div>
        <div className="atlas-hero__index"><span>01 / 04</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
      <div className="atlas-hero__visual">
        <div className="atlas-hero__visual-label"><span>FIELD NOTE 001</span><span>THE SYSTEM BUILDER</span></div>
        <Image src="/generated/systems-atlas-hero.png" alt="Exploded cobalt and ceramic machine assembly in a dark blue studio" fill priority sizes="(max-width: 760px) 100vw, 53vw" />
        <div className="atlas-hero__caption"><span>DESIGN / ENGINEERING / EXPERIMENT</span><strong>Ideas made operational.</strong></div>
      </div>
    </section>

    <section className="atlas-intro" id="about" aria-labelledby="about-title"><p className="atlas-kicker">WHAT I DO <span>↘</span></p><div><h2 id="about-title">From first sketch to the thing people actually use.</h2><p>My work crosses AI, media, product engineering, and native apps. I care about the whole system: the experience on the surface and the machinery beneath it.</p><div className="atlas-focus">{focus.map(item => <span key={item}>{item}</span>)}</div></div></section>

    <section className="atlas-work" id="work" aria-labelledby="work-title"><div className="atlas-section-head"><div><p className="atlas-kicker">SELECTED WORK / 2024—2026</p><h2 id="work-title">Proof in the<br /><em>building.</em></h2></div><p>Tools made for real workflows, from editing timelines to running agents locally.</p></div><div className="atlas-projects">{featuredProjects.map((project, index) => <article className={`atlas-project atlas-project--${project.mode}`} key={project.name}><div className="atlas-project__top"><span>{String(index + 1).padStart(2, "0")} / {project.mode.toUpperCase()}</span><ArrowUpRight size={21} aria-hidden="true" /></div><div className="atlas-project__body"><h3>{project.name}</h3><p>{project.short}</p></div><div className="atlas-project__bottom"><span>{project.stack.join(" · ")}</span><a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source`}>View project <ArrowUpRight size={15} /></a></div></article>)}</div></section>

    <section className="atlas-experience" id="experience" aria-labelledby="experience-title"><div className="atlas-experience__aside"><p className="atlas-kicker">EXPERIENCE / THE LONG VIEW</p><h2 id="experience-title">Built with<br /><em>range.</em></h2><p>Engineering leadership across fintech, clinical technology, media, and developer platforms.</p></div><div className="atlas-roles">{career.map(role => <div className="atlas-role" key={`${role.company}-${role.role}`}><time>{role.years}</time><div><strong>{role.company}</strong><span>{role.role}</span></div><span className="atlas-role__arrow">↗</span></div>)}</div></section>

    <footer className="atlas-footer"><div><p className="atlas-kicker">NEXT / YOUR IDEA</p><h2>Have a hard problem?<br /><em>Let&apos;s make it work.</em></h2><a className="atlas-button atlas-button--light" href="mailto:hello@kavyrattana.com">Start a conversation <Mail size={18} /></a></div><div className="atlas-footer__bottom"><span>© 2026 KAVY RATTANA</span><a href="https://github.com/leancoderkavy" target="_blank" rel="noreferrer"><Github size={16} /> GITHUB</a><a href="#top">BACK TO TOP ↑</a></div></footer>
  </main>;
}
