"use client";

import Reveal from "./Reveal";

export default function StorySection() {
  return (
    <section className="section">
      <Reveal className="app-card">
        <p className="label">Our Story</p>
        <h2>Where the sea meets the table.</h2>
      </Reveal>
      <div className="section-grid" style={{ marginTop: "1.5rem" }}>
        <Reveal delay={0.1} className="app-card">
          <p className="story-quote">
            We opened a handful of tables on this cliff in 1987, when the path
            down was still a goat track and the catch arrived in wooden crates.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="app-card">
          <p>
            The rooms have been whitewashed a thousand times since. The kitchen
            has not changed its mind. Fish is chosen at first light. Bread is
            baked twice a day. Wine is poured as if it were water from the
            village — generously, without ceremony.
          </p>
          <p style={{ marginTop: "1.25rem" }}>
            Thalassa is still a family house. Grandchildren now run the terrace;
            the same olive trees shade the walk. We cook for those who come
            looking for the island, not a performance of it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
