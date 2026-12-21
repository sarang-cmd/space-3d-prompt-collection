import { motion } from "motion/react";
import Starfield from "./Starfield.jsx";
import { IconArrow } from "./Icons.jsx";

const ease = [0.22, 1, 0.36, 1];

export default function Hero({ meta }) {
  const stats = [
    { value: String(meta.total), label: "Ready to paste prompts" },
    { value: "4", label: "Scene families" },
    { value: `${meta.minChars.toLocaleString("en-US")} to ${meta.maxChars.toLocaleString("en-US")}`, label: "Characters per prompt" },
    { value: "13", label: "Rules behind each one" }
  ];

  return (
    <section className="hero" id="top">
      <Starfield />
      <div className="hero-veil" aria-hidden="true" />
      <div className="container hero-inner">
        <motion.p
          className="eyebrow hero-eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          <span className="eyebrow-dot" aria-hidden="true" />
          Sarang's Space <span className="sep">/</span> Prompt Collection
        </motion.p>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease }}
        >
          Thirty prompts
          <br />
          for building <em>space.</em>
        </motion.h1>

        <motion.p
          className="hero-lede"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          A ready-to-paste collection for GPT-6.3 Astra, written for Three.js pages that open on a
          finished scene and hold up when the camera moves. Read one, copy it, or describe a new
          idea and let Groq draft it in the same style.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          <a className="btn btn-primary" href="#collection">
            Browse the collection <IconArrow />
          </a>
          <a className="btn btn-ghost" href="#studio">
            Write a new prompt
          </a>
        </motion.div>

        <motion.dl
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
