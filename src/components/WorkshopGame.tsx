"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type MoveInput = { x: number; z: number };

export function WorkshopGame({
  playing,
  active,
  moveInput,
  onProximityChange,
  onActivate,
}: {
  playing: boolean;
  active: boolean;
  moveInput: MoveInput;
  onProximityChange: (near: boolean) => void;
  onActivate: () => void;
}) {
  const [position, setPosition] = useState({ x: 76, y: 72 });
  const keys = useRef(new Set<string>());
  const nearMachine = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      setPosition({ x: 76, y: 72 });
      onProximityChange(false);
    }
  }, [onProximityChange, playing]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (
        playing
        && ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)
      ) {
        event.preventDefault();
        keys.current.add(key);
        if (!event.repeat) {
          const x = Number(key === "d" || key === "arrowright")
            - Number(key === "a" || key === "arrowleft");
          const y = Number(key === "s" || key === "arrowdown")
            - Number(key === "w" || key === "arrowup");
          setPosition((current) => ({
            x: Math.max(12, Math.min(88, current.x + x * 1.25)),
            y: Math.max(46, Math.min(84, current.y + y * 1.05)),
          }));
        }
      }
      if (playing && nearMachine.current && (key === "e" || event.key === "Enter")) onActivate();
    };
    const onKeyUp = (event: KeyboardEvent) => keys.current.delete(event.key.toLowerCase());
    window.addEventListener("keydown", onKeyDown, { passive: false });
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [onActivate, playing]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (!stageRef.current) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      stageRef.current.style.setProperty("--pointer-x", `${(x * -7).toFixed(2)}px`);
      stageRef.current.style.setProperty("--pointer-y", `${(y * -5).toFixed(2)}px`);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    if (!playing || !active) return;
    let previous = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(0.04, (now - previous) / 1000);
      previous = now;
      const keyboardX = Number(keys.current.has("d") || keys.current.has("arrowright"))
        - Number(keys.current.has("a") || keys.current.has("arrowleft"));
      const keyboardY = Number(keys.current.has("s") || keys.current.has("arrowdown"))
        - Number(keys.current.has("w") || keys.current.has("arrowup"));
      const dx = Math.max(-1, Math.min(1, keyboardX + moveInput.x));
      const dy = Math.max(-1, Math.min(1, keyboardY + moveInput.z));

      if (Math.abs(dx) + Math.abs(dy) > 0.02) {
        setPosition((current) => {
          const length = Math.hypot(dx, dy) || 1;
          return {
            x: Math.max(12, Math.min(88, current.x + (dx / length) * delta * 17)),
            y: Math.max(46, Math.min(84, current.y + (dy / length) * delta * 13)),
          };
        });
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [active, moveInput.x, moveInput.z, playing]);

  useEffect(() => {
    const distance = Math.hypot(position.x - 38, (position.y - 60) * 1.25);
    const near = distance < 13;
    if (near !== nearMachine.current) {
      nearMachine.current = near;
      onProximityChange(near);
    }
  }, [onProximityChange, position]);

  const style = {
    "--robot-x": `${position.x}%`,
    "--robot-y": `${position.y}%`,
    "--robot-scale": 0.68 + position.y / 150,
    "--camera-x": `${((50 - position.x) * 0.7).toFixed(2)}px`,
    "--camera-y": `${((64 - position.y) * 0.55).toFixed(2)}px`,
  } as CSSProperties;

  return (
    <div
      ref={stageRef}
      className={playing ? "workshop-stage workshop-stage--playing" : "workshop-stage"}
      style={style}
      aria-hidden="true"
    >
      <div className="workshop-atmosphere" />
      <div className="workshop-world" />
      <div className="workshop-lights" />
      <div className={nearMachine.current ? "premiere-beacon is-near" : "premiere-beacon"} />
      <img
        className={playing ? "courier-sprite is-driving" : "courier-sprite"}
        src="/game-art/courier-v2.webp"
        alt=""
        draggable={false}
      />
      <div className="workshop-foreground" />
    </div>
  );
}
