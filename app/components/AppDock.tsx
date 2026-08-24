"use client";

import { useEffect, useState } from "react";

export default function AppDock() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = document.getElementById("app-content");
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setOn(entry.isIntersecting),
      { threshold: 0.04 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`app-dock${on ? " is-on" : ""}`} aria-hidden={!on}>
      <div className="app-dock-inner">
        <div>
          <p className="app-dock-kicker">Golden hour</p>
          <p className="app-dock-copy">Limited terrace seating</p>
        </div>
        <a href="#reserve" className="app-dock-cta">
          Reserve
        </a>
      </div>
    </div>
  );
}
