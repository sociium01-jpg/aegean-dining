"use client";

import { FRAME_COUNT } from "./ScrollHero";
import Reveal from "./Reveal";

const STILL_INDEX = Math.min(235, FRAME_COUNT - 1);
const stillSrc = `/frames/frame_${String(STILL_INDEX + 1).padStart(4, "0")}.jpg`;

export default function ExperienceSection() {
  return (
    <section className="section">
      <div className="section-grid">
        <Reveal className="app-card">
          <p className="label">The Aegean Experience</p>
          <h2>Evenings written in salt and stone.</h2>
          <p>
            Arrive as the sun lowers over the caldera. A glass of assyrtiko,
            bread still warm, olive oil from groves on the island&apos;s quieter
            side. Service moves at the pace of the light — unhurried, exact.
          </p>
          <p style={{ marginTop: "1.25rem" }}>
            Below the terrace the cliff falls to dark water. Above it, white
            rooms catch the last gold. This is dining as the Cyclades have
            always known it: the sea close enough to season the air.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={stillSrc}
            alt="Thalassa at golden hour, white terraces above the Aegean"
            className="experience-still"
          />
        </Reveal>
      </div>
    </section>
  );
}
