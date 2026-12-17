"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Crosshair,
  Github,
  RotateCcw,
  Shield,
  Sparkles,
  Swords,
  X,
} from "lucide-react";
import { type CSSProperties, useEffect, useMemo, useState } from "react";
import { career, featuredProjects, type Project } from "@/data/projects";

const cardArt = [
  "/game-art/kos-mos-command-v1.png",
  "/game-art/kos-mos-combat-v1.png",
  "/game-art/kos-mos-command-v1.png",
  "/game-art/kos-mos-combat-v1.png",
  "/game-art/kos-mos-command-v1.png",
  "/game-art/kos-mos-combat-v1.png",
];

const combatSpecs = [
  ["TIMELINE", 96, "CREATIVE OPS"],
  ["LOCAL", 91, "AGENT CORE"],
  ["EDITORIAL", 89, "MEDIA OPS"],
  ["MARKET", 87, "TOOLCHAIN"],
  ["MOBILE", 84, "NATIVE OPS"],
  ["WORKBENCH", 82, "MEDIA OPS"],
] as const;

type CardRecord = Project & {
  index: number;
  art: string;
  stat: string;
  power: number;
  className: string;
};

const deck: CardRecord[] = featuredProjects.map((project, index) => ({
  ...project,
  index,
  art: cardArt[index],
  stat: combatSpecs[index][0],
  power: combatSpecs[index][1],
  className: combatSpecs[index][2],
}));

function cardStyle(index: number): CSSProperties {
  return { "--hand-angle": `${(index - 1) * 4}deg` } as CSSProperties;
}

export function PortfolioCardGame() {
  const [started, setStarted] = useState(false);
  const [deployed, setDeployed] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [inspected, setInspected] = useState<CardRecord | null>(null);
  const [dossierOpen, setDossierOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const availableCards = useMemo(
    () => deck.filter((card) => !deployed.includes(card.index)).slice(0, 3),
    [deployed],
  );
  const hasWon = deployed.length === deck.length;
  const activeCard = selected === null ? null : deck[selected];

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setInspected(null);
        setDossierOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function deploySelectedCard() {
    if (selected === null || deployed.includes(selected)) return;
    const next = deck[selected];
    setDeployed((current) => [...current, selected]);
    setSelected(null);
    setInspected(next);
  }

  function resetCampaign() {
    setDeployed([]);
    setSelected(null);
    setInspected(null);
    setDossierOpen(false);
  }

  return (
    <main className="card-game" aria-label="KOS-MOS portfolio card game">
      <div className="card-game__playmat" aria-hidden="true">
        <Image src="/game-art/kos-mos-playmat-v1.png" alt="" fill priority sizes="100vw" />
      </div>
      <div className="card-game__vignette" aria-hidden="true" />
      <div className="card-game__noise" aria-hidden="true" />

      <header className="card-game__header">
        <a href="#battlefield" className="card-game__brand">KAVY RATTANA <span>KOS-MOS SYSTEMS</span></a>
        <div className="card-game__turn"><i /><span>TURN {String(deployed.length + 1).padStart(2, "0")}</span><strong>{hasWon ? "CAMPAIGN CLEAR" : "PLAYER PHASE"}</strong></div>
        <button className="card-game__reset" onClick={resetCampaign} aria-label="Restart campaign"><RotateCcw size={15} /> Reset</button>
      </header>

      <section className="card-game__status" aria-label="Campaign status">
        <div><span>MISSION</span><strong>UNVEIL THE BUILD</strong></div>
        <div><span>DEPLOYED</span><strong>{String(deployed.length).padStart(2, "0")} / 06</strong></div>
        <div><span>ENEMY STATE</span><strong>{hasWon ? "ARCHIVE BREACHED" : "LOCKED"}</strong></div>
      </section>

      <section className="card-game__battlefield" id="battlefield" aria-label="Portfolio command board">
        <div className="card-game__kosmos" aria-hidden="true"><Image src="/game-art/kos-mos-unit-v1.png" alt="" fill sizes="(max-width: 720px) 72vw, 34vw" /></div>
        <div className="card-game__targeting" aria-hidden="true"><Crosshair size={16} /><span>ORBITAL COMMAND / 77.34N</span></div>
        <div className="card-game__slots">
          {deck.map((card) => {
            const isDeployed = deployed.includes(card.index);
            return isDeployed ? (
              <motion.button
                key={card.name}
                className="game-slot game-slot--deployed"
                onClick={() => setInspected(card)}
                layout
                initial={reduceMotion ? false : { opacity: 0, scale: 0.78, rotateY: -70 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                aria-label={`Inspect ${card.name}`}
              >
                <Image src={card.art} alt="" fill sizes="180px" />
                <span className="game-slot__foil" />
                <small>{String(card.index + 1).padStart(2, "0")}</small>
                <strong>{card.name}</strong>
                <i>{card.power}</i>
              </motion.button>
            ) : (
              <div className="game-slot game-slot--sealed" key={card.name} aria-label="Sealed portfolio card">
                <span>{String(card.index + 1).padStart(2, "0")}</span><i /><i />
              </div>
            );
          })}
        </div>
      </section>

      <section className="card-game__hand" aria-label="Available project cards">
        <div className="card-game__hand-heading">
          <div><span>YOUR HAND</span><h1>{hasWon ? "Dossier unlocked." : "Choose a system to deploy."}</h1></div>
          <p>{hasWon ? "Every project card is now online. Open the dossier to view the engineering record." : "Deploy cards in any order. Each successful sortie opens its project dossier."}</p>
        </div>
        {hasWon ? (
          <div className="card-game__victory">
            <Sparkles size={20} /><div><strong>FULL CAREER DOSSIER UNLOCKED</strong><span>15+ years across product, AI, media, and native systems.</span></div>
            <button onClick={() => setDossierOpen(true)}>Open dossier <ArrowRight size={17} /></button>
          </div>
        ) : (
          <div className="card-game__hand-action">
            <div className="game-hand-cards">
              {availableCards.map((card, handIndex) => (
                <button
                  className={`game-card ${selected === card.index ? "is-selected" : ""}`}
                  key={card.name}
                  style={cardStyle(handIndex)}
                  onClick={() => setSelected(card.index)}
                  aria-pressed={selected === card.index}
                >
                  <div className="game-card__art"><Image src={card.art} alt="" fill sizes="(max-width: 720px) 38vw, 220px" /></div>
                  <div className="game-card__frame" />
                  <span className="game-card__number">{String(card.index + 1).padStart(2, "0")}</span>
                  <span className="game-card__class">{card.className}</span>
                  <h2>{card.name}</h2>
                  <div className="game-card__stats"><span>{card.stat}</span><strong>{card.power}</strong></div>
                </button>
              ))}
            </div>
            <button className="card-game__deploy" disabled={!activeCard} onClick={deploySelectedCard}>
              <Swords size={18} /> {activeCard ? `Deploy ${activeCard.name}` : "Select a card"} <ArrowRight size={18} />
            </button>
          </div>
        )}
      </section>

      <AnimatePresence>
        {!started ? (
          <motion.section className="card-game__briefing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="briefing-card">
              <span>KOS-MOS SYSTEMS / PILOT ACCESS</span>
              <h1>Build your way through the portfolio.</h1>
              <p>Six deployed systems. Six project dossiers. One engineering record.</p>
              <button onClick={() => setStarted(true)}>Initiate sortie <ArrowRight size={19} /></button>
              <small>SELECT → DEPLOY → UNVEIL</small>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {inspected ? (
          <motion.div className="card-game__modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setInspected(null)}>
            <motion.article className="card-game__modal" role="dialog" aria-modal="true" aria-labelledby="card-dossier-title" initial={reduceMotion ? false : { opacity: 0, y: 34, rotateX: -7 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: .32, ease: [0.16, 1, 0.3, 1] }} onClick={(event) => event.stopPropagation()}>
              <button className="card-game__close" onClick={() => setInspected(null)} aria-label="Close project dossier"><X size={19} /></button>
              <div className="card-game__modal-art"><Image src={inspected.art} alt="" fill sizes="(max-width: 720px) 100vw, 520px" /></div>
              <div className="card-game__modal-copy"><span>{inspected.className} / CARD {String(inspected.index + 1).padStart(2, "0")}</span><h1 id="card-dossier-title">{inspected.name}</h1><strong>{inspected.short}</strong><p>{inspected.description}</p><dl><div><dt>Capability</dt><dd>{inspected.proof}</dd></div><div><dt>Stack</dt><dd>{inspected.stack.join(" / ")}</dd></div></dl><div><a href={inspected.href} target="_blank" rel="noreferrer"><Github size={16} /> Source</a>{inspected.live ? <a href={inspected.live} target="_blank" rel="noreferrer">Launch <ArrowUpRight size={16} /></a> : null}</div></div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {dossierOpen ? (
          <motion.div className="card-game__modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDossierOpen(false)}>
            <motion.article className="card-game__dossier" role="dialog" aria-modal="true" aria-labelledby="career-dossier-title" initial={reduceMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={(event) => event.stopPropagation()}>
              <button className="card-game__close" onClick={() => setDossierOpen(false)} aria-label="Close career dossier"><X size={19} /></button>
              <span>CAREER DOSSIER / UNLOCKED</span><h1 id="career-dossier-title">15+ years of systems engineering.</h1>
              <div className="card-game__career-list">{career.map((role, index) => <article key={`${role.company}-${role.role}`}><span>{String(index + 1).padStart(2, "0")}</span><time>{role.years}</time><strong>{role.company}</strong><p>{role.role}</p></article>)}</div>
              <a className="card-game__contact" href="mailto:hello@kavyrattana.com"><Shield size={18} /> Open a new mission <ArrowRight size={18} /></a>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
