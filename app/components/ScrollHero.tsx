"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

export const FRAME_COUNT = 241;

const CREAM = "#F4EFE7";
const RISE = [0.16, 1, 0.3, 1] as const;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export default function ScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useMotionValue(0);
  const reduce = useReducedMotion();

  const beat1Opacity = useTransform(progress, [0, 0.14], [1, 0]);
  const beat1Y = useTransform(progress, [0, 0.14], [0, -36]);

  const beat2Opacity = useTransform(
    progress,
    [0.18, 0.28, 0.38, 0.5],
    [0, 1, 1, 0],
  );
  const beat2X = useTransform(
    progress,
    [0.18, 0.28, 0.38, 0.5],
    [40, 0, 0, 32],
  );
  const beat2Y = useTransform(
    progress,
    [0.18, 0.28, 0.38, 0.5],
    [0, 0, 0, -22],
  );

  const beat3Opacity = useTransform(
    progress,
    [0.54, 0.64, 0.78, 0.88],
    [0, 1, 1, 0],
  );
  const beat3X = useTransform(
    progress,
    [0.54, 0.64, 0.78, 0.88],
    [-40, 0, 0, 0],
  );

  const beat4Opacity = useTransform(progress, [0.88, 0.96, 1], [0, 1, 1]);
  const beat4Y = useTransform(progress, [0.88, 0.96, 1], [36, 0, 0]);
  const beat4Glow = useTransform(progress, [0.86, 0.96, 1], [0, 1, 1]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    const wanted = { current: 0 };
    const painted = { current: -1 };
    let raf = 0;

    const draw = (index: number): boolean => {
      const cw = window.visualViewport?.width ?? window.innerWidth;
      const ch = window.visualViewport?.height ?? window.innerHeight;
      ctx.fillStyle = CREAM;
      ctx.fillRect(0, 0, cw, ch);

      const img = images[index];
      if (!img || !img.complete || img.naturalWidth === 0) {
        return false;
      }

      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
      return true;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = Math.round(window.visualViewport?.width ?? window.innerWidth);
      const h = Math.round(window.visualViewport?.height ?? window.innerHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      painted.current = -1;
      const ok = draw(wanted.current);
      if (ok) painted.current = wanted.current;
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const idx = i;
      img.onload = () => {
        if (wanted.current === idx) {
          const ok = draw(idx);
          if (ok) painted.current = idx;
        }
      };
      img.src = `/frames/frame_${String(i + 1).padStart(4, "0")}.jpg`;
      images[i] = img;
    }

    const loop = () => {
      const rect = container.getBoundingClientRect();
      const denom = container.offsetHeight - window.innerHeight;
      const p = denom > 0 ? clamp(-rect.top / denom, 0, 1) : 0;
      progress.set(p);
      wanted.current = Math.round(p * (FRAME_COUNT - 1));
      if (painted.current !== wanted.current) {
        const ok = draw(wanted.current);
        if (ok) painted.current = wanted.current;
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    window.visualViewport?.addEventListener("resize", resize);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.visualViewport?.removeEventListener("resize", resize);
      for (const img of images) {
        if (img) img.onload = null;
      }
    };
  }, [progress]);

  const instant = reduce ? { duration: 0, delay: 0 } : undefined;

  return (
    <div ref={containerRef} className="hero-scrub" style={{ height: "500vh" }}>
      <div className="hero-sticky">
        <canvas
          ref={canvasRef}
          style={{ width: "100%", height: "100%", display: "block" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          <motion.div
            data-beat="1"
            className="hero-beat hero-beat-1"
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "0 8vw 12vh",
              background:
                "linear-gradient(to top, rgba(32,25,18,0.68) 0%, rgba(32,25,18,0.20) 45%, transparent 100%)",
              opacity: beat1Opacity,
              y: beat1Y,
            }}
          >
            <motion.p
              className="label"
              initial={reduce ? false : { y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={
                instant ?? { duration: 1, delay: 0.05, ease: RISE }
              }
              style={{ marginBottom: "1.1rem" }}
            >
              Aegean Dining · Since 1987
            </motion.p>
            <motion.h1
              className="display"
              initial={reduce ? false : { y: 56, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={
                instant ?? { duration: 1.3, delay: 0.2, ease: RISE }
              }
              style={{
                fontSize: "clamp(2.8rem, 7vw, 6.5rem)",
                color: "#F8F2E8",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                marginBottom: "1.15rem",
              }}
            >
              Thalassa
            </motion.h1>
            <motion.p
              initial={reduce ? false : { y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={
                instant ?? { duration: 1.1, delay: 0.4, ease: RISE }
              }
              style={{
                fontWeight: 300,
                color: "#F4EFE7",
                maxWidth: 460,
                lineHeight: 1.7,
                fontSize: "1.05rem",
                marginBottom: "1.8rem",
              }}
            >
              Tables on the caldera. Catch brought in at dawn. A kitchen that
              still cooks as if the island were watching.
            </motion.p>
            <motion.a
              href="#reserve"
              className="hero-cta"
              initial={reduce ? false : { y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={
                instant ?? { duration: 1, delay: 0.55, ease: RISE }
              }
              whileHover={reduce ? undefined : { scale: 1.04, backgroundColor: "#D18A61" }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              style={{ width: "fit-content" }}
            >
              Discover the Restaurant
            </motion.a>
          </motion.div>

          <motion.p
            className="beat-side"
            data-beat="2"
            style={{
              position: "absolute",
              right: "8vw",
              top: "50%",
              marginTop: "-4.5rem",
              maxWidth: 340,
              fontWeight: 300,
              color: "#F8F2E8",
              fontSize: "1.12rem",
              lineHeight: 1.7,
              textAlign: "right",
              opacity: beat2Opacity,
              x: beat2X,
              y: beat2Y,
            }}
          >
            The terrace opens onto the caldera — wind off the water, stone still
            warm from the day, a table that faces the last light.
          </motion.p>

          <motion.p
            className="beat-side"
            data-beat="3"
            style={{
              position: "absolute",
              left: "8vw",
              top: "46%",
              maxWidth: 340,
              fontWeight: 300,
              color: "#F8F2E8",
              fontSize: "1.12rem",
              lineHeight: 1.7,
              opacity: beat3Opacity,
              x: beat3X,
            }}
          >
            We cook what the boats bring. Wild oregano, island olive oil, fire.
            Nothing that cannot be named in a single breath.
          </motion.p>

          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center, rgba(32,25,18,0.6) 0%, rgba(32,25,18,0.25) 50%, transparent 78%)",
              opacity: beat4Glow,
            }}
          />

          <motion.div
            data-beat="4"
            className="hero-beat hero-beat-4"
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "0 1.5rem",
              opacity: beat4Opacity,
              y: beat4Y,
            }}
          >
            <p className="label" style={{ marginBottom: "1.15rem" }}>
              Limited Seating · Golden Hour
            </p>
            <h2
              className="display"
              style={{
                fontSize: "clamp(2.4rem, 6vw, 5.2rem)",
                color: "#F8F2E8",
                maxWidth: "18ch",
                lineHeight: 1.12,
                marginBottom: "1.9rem",
              }}
            >
              An evening held in the last light.
            </h2>
            <motion.a
              href="#reserve"
              className="hero-cta"
              whileHover={
                reduce
                  ? undefined
                  : { scale: 1.04, backgroundColor: "#D18A61" }
              }
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              Reserve Your Table
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
