"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { career, featuredProjects } from "@/data/projects";
import { GundamFrame, GundamParticleField } from "@/components/GundamVisual";

export function Portfolio() {
  const [selected, setSelected] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const project = selected === null ? null : featuredProjects[selected];
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const hangarX = useSpring(useTransform(pointerX, [-1, 1], [5, -5]), { stiffness: 45, damping: 22 });
  const hangarY = useSpring(useTransform(pointerY, [-1, 1], [3, -3]), { stiffness: 45, damping: 22 });
  const mechaX = useSpring(useTransform(pointerX, [-1, 1], [-8, 8]), { stiffness: 50, damping: 20 });
  const mechaY = useSpring(useTransform(pointerY, [-1, 1], [-5, 5]), { stiffness: 50, damping: 20 });

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, []);

  return <main className="reference-page" onPointerMove={(event) => {
    if (reduceMotion) return;
    pointerX.set((event.clientX / window.innerWidth - .5) * 2);
    pointerY.set((event.clientY / window.innerHeight - .5) * 2);
  }}>
    <section className="reference-hero" id="home">
      <motion.div className="reference-hero__hangar" aria-hidden="true" style={reduceMotion ? undefined : { x: hangarX, y: hangarY, scale: 1.02 }}><img src="/hangar-gallery-v1.png" alt="" /></motion.div>
      <motion.div className="reference-hero__mecha" aria-hidden="true" style={reduceMotion ? undefined : { x: mechaX, y: mechaY }} initial={reduceMotion ? false : { opacity: .6, scale: .97, clipPath: "inset(0 0 12% 0)" }} animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }} transition={{ opacity: { duration: .65 }, scale: { duration: .85, ease: [.16,1,.3,1] }, clipPath: { duration: 1.15, ease: [.76,0,.24,1] } }}><img src="/mecha-cutout-v1.png" alt="" /></motion.div>
      <div className="reference-hero__shade" aria-hidden="true" />
      <div className="reference-hero__depth-deck" aria-hidden="true"><i/><i/><i/></div>
      <GundamParticleField tone="acid" className="reference-hero__particles" />

      <header className="reference-nav">
        <a className="reference-nav__brand" href="#home">KAVY RATTANA</a>
        <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a><a className="reference-nav__talk" href="mailto:hello@kavyrattana.com">Let&apos;s talk</a></nav>
      </header>

      <div className="reference-copy">
        <motion.h1 initial={reduceMotion ? false : { opacity: .78, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.16,1,.3,1] }}>I build<br/>ambitious<br/>systems.</motion.h1>
        <p>AI tools, creative automation,<br/>and native applications.</p>
        <div className="reference-actions"><a className="reference-button reference-button--primary" href="#work"><ArrowRight size={17}/> Explore selected work</a><a className="reference-button" href="https://github.com/leancoderkavy" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div>
      </div>

      <aside className="reference-projects" id="selected-work" aria-label="Selected systems">
        <div className="reference-projects__heading"><i/><span>Selected systems</span><ArrowRight size={17}/></div>
        <ol>{featuredProjects.map((item,index) => <li key={item.name}><button onClick={() => setSelected(index)}><span>{String(index+1).padStart(2,"0")}</span><strong>{item.name}</strong><ArrowRight size={17}/></button></li>)}</ol>
      </aside>

      <a className="reference-scroll" href="#work"><i/><span>Scroll</span></a>
    </section>

    <section className="reference-work reference-cinematic" id="work">
      <motion.div className="reference-section-heading" initial={reduceMotion ? false : {opacity:.76,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.4}} transition={{duration:.7,ease:[.16,1,.3,1]}}><span>01</span><h2>Selected work</h2><p>Tools and native products built to move real creative and technical workflows forward.</p></motion.div>
      <div className="reference-work-layout">
        <GundamFrame className="reference-work-visual" tone="acid" media={<Image src="/gundam-work-v2.png" alt="Mobile suit undergoing systems calibration inside an industrial service bay" fill sizes="(max-width: 900px) 100vw, 48vw"/>}><figcaption><i/><span>Creative systems / active</span><small>06 modules online</small></figcaption></GundamFrame>
        <div className="reference-work-list">{featuredProjects.map((item,index)=><motion.button key={item.name} onClick={()=>setSelected(index)} initial={reduceMotion ? false : {opacity:.76,x:18}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.5}} transition={{duration:.5,delay:index*.055,ease:[.16,1,.3,1]}}><span>{String(index+1).padStart(2,"0")}</span><div><h3>{item.name}</h3><p>{item.short}</p></div><small>{item.stack.join(" · ")}</small><ArrowUpRight size={22}/></motion.button>)}</div>
      </div>
    </section>

    <section className="reference-experience reference-cinematic" id="experience">
      <motion.div className="reference-section-heading" initial={reduceMotion ? false : {opacity:.76,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.4}} transition={{duration:.7,ease:[.16,1,.3,1]}}><span>02</span><h2>Experience</h2><p>Engineering leadership across fintech, clinical technology, media, and developer platforms.</p></motion.div>
      <div className="reference-experience-layout"><div className="reference-career-list">{career.map((role,index)=><motion.article key={`${role.company}-${role.role}`} initial={reduceMotion ? false : {opacity:.76,x:-18}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.7}} transition={{duration:.45,delay:index*.045}}><span>{String(index+1).padStart(2,"0")}</span><time>{role.years}</time><h3>{role.company}</h3><p>{role.role}</p></motion.article>)}</div><GundamFrame className="reference-experience-visual" tone="amber" media={<Image src="/gundam-experience-v1.png" alt="Full-height mobile suit undergoing maintenance inside a service gantry" fill sizes="(max-width: 900px) 100vw, 44vw"/>}><figcaption><span>15+ years building</span><i>Engineering / product / systems</i></figcaption></GundamFrame></div>
    </section>

    <section className="reference-about" id="about"><GundamFrame className="reference-about__visual" tone="plasma" particles={false} media={<Image src="/gundam-about-v1.png" alt="Mobile suit preparing to leave a monumental industrial launch bay" fill sizes="100vw"/>}/><div className="reference-about__shade"/><GundamParticleField tone="plasma" className="reference-about__particles"/><motion.div className="reference-about__content" initial={reduceMotion ? false : {opacity:.76,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.8,ease:[.16,1,.3,1]}}><span>03 / ABOUT</span><h2>I make difficult systems feel inevitable.</h2><p>Staff engineer, product builder, and creative automation obsessive. Based in Los Angeles and building across web, native, media, and AI.</p><div><a href="mailto:hello@kavyrattana.com">Let&apos;s build something <ArrowRight size={20}/></a><a href="https://github.com/leancoderkavy" target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a></div></motion.div><footer><span>KAVY RATTANA © 2026</span><a href="#home">Back to top ↑</a></footer></section>

    <AnimatePresence>{project ? <motion.div className="project-modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setSelected(null)}><motion.article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={reduceMotion ? false : {opacity:0,x:70}} animate={{opacity:1,x:0}} exit={{opacity:0,x:40}} transition={{duration:.36,ease:[.16,1,.3,1]}} onClick={event=>event.stopPropagation()}><button className="project-modal__close" onClick={()=>setSelected(null)} aria-label="Close project"><X size={20}/></button><div className="project-modal__number">SYSTEM {String(selected!+1).padStart(2,"0")}</div><span className="project-modal__mode">{project.mode}</span><h1 id="project-modal-title">{project.name}</h1><strong>{project.short}</strong><p>{project.description}</p><dl><div><dt>Stack</dt><dd>{project.stack.join(" / ")}</dd></div><div><dt>Proof</dt><dd>{project.proof}</dd></div></dl><div className="project-modal__actions">{project.live?<a href={project.live} target="_blank" rel="noreferrer">Launch <ArrowUpRight size={16}/></a>:null}<a href={project.href} target="_blank" rel="noreferrer"><Github size={16}/> Source</a></div></motion.article></motion.div>:null}</AnimatePresence>
  </main>;
}
