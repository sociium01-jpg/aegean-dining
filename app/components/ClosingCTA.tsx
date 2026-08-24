"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

export default function ClosingCTA() {
  const reduce = useReducedMotion();

  return (
    <section className="closing" id="reserve">
      <div className="closing-glow" />
      <Reveal>
        <p className="label">Join Us by the Aegean</p>
        <h2>
          Come for the view.
          <em>Stay for the experience.</em>
        </h2>
        <p className="sub">
          Golden-hour seatings are limited. Write to us for a table on the
          terrace — we will keep a place facing west.
        </p>
        <motion.a
          href="mailto:reservations@thalassa.gr"
          className="page-cta"
          whileHover={
            reduce ? undefined : { scale: 1.04, backgroundColor: "#D18A61" }
          }
          whileTap={reduce ? undefined : { scale: 0.98 }}
        >
          Reserve a Table
        </motion.a>
      </Reveal>
    </section>
  );
}
