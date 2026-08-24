"use client";

import Reveal from "./Reveal";

const dishes = [
  {
    name: "Grilled octopus",
    desc: "Charred over vine wood, lemon, capers, and a spoon of fava from Santorini.",
    price: "28",
  },
  {
    name: "Horiatiki",
    desc: "Island tomatoes, barrel feta, oregano, and olive oil pressed that morning.",
    price: "16",
  },
  {
    name: "Lavraki",
    desc: "Whole sea bass, grilled simply, with wild greens and lemon confit.",
    price: "36",
  },
  {
    name: "Lamb kleftiko",
    desc: "Shoulder baked in parchment with thyme, garlic, and slow potatoes.",
    price: "34",
  },
  {
    name: "Prawns saganaki",
    desc: "Gulf prawns in tomato, ouzo, and melted graviera, finished with dill.",
    price: "32",
  },
  {
    name: "Moussaka",
    desc: "Aubergine, cinnamon-scented lamb, and béchamel the colour of cream.",
    price: "26",
  },
  {
    name: "Spanakopita",
    desc: "Filo, spinach, and mizithra — crisp, green, and made to share.",
    price: "14",
  },
  {
    name: "Galaktoboureko",
    desc: "Semolina custard in syruped filo, served with strained yogurt.",
    price: "12",
  },
];

export default function MenuSection() {
  return (
    <section className="section">
      <Reveal className="app-card">
        <p className="label">From Land & Sea</p>
        <h2>A taste of the Mediterranean.</h2>
      </Reveal>
      <div className="menu-list">
        {dishes.map((dish, i) => (
          <Reveal key={dish.name} delay={0.1 * (i % 2)}>
            <article className="menu-item">
              <h3>{dish.name}</h3>
              <span className="price">€{dish.price}</span>
              <p>{dish.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
