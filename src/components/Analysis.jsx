import { motion } from "motion/react";
import { COLLECTION_NOTES } from "../data/analysis.js";

const ease = [0.22, 1, 0.36, 1];
const GROUP_META = {
  visualizations: { tone: "amber", label: "Can be honest", fake: "Can be faked convincingly" },
  "hail-mary": { tone: "amber", label: "Can be honest", fake: "Is fiction" },
  physics: { tone: "amber", label: "What is computed", fake: "What is scaled or precomputed" },
  scenes: { tone: "amber", label: "Can be honest", fake: "Is plausible design, not engineering" }
};

export default function Analysis({ meta }) {
  const notes = COLLECTION_NOTES;
  const total = meta.total;

  return (
    <section className="section analysis" id="analysis">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow"><span className="eyebrow-num">03</span> Full analysis</p>
          <h2 className="section-title">What these scenes can and cannot fake</h2>
          <p className="section-lede">
            The longer notes from ANALYSIS.md. A strong model can make one frame look expensive
            almost anywhere. A careful viewer learns where to look, and which control to drag.
          </p>
        </div>

        <div className="analysis-top">
          <div className="analysis-what">
            <p className="label">What the collection is</p>
            {notes.what.map((p) => <p key={p} className="body-p">{p}</p>)}
            <div className="mix-table" role="table" aria-label="Prompt mix">
              <div className="mix-row mix-head" role="row">
                <span role="columnheader">Group</span>
                <span role="columnheader">Prompts</span>
                <span role="columnheader" className="num">Count</span>
              </div>
              {meta.categories.map((c) => (
                <div className="mix-row" role="row" key={c.slug}>
                  <span role="cell">{c.label}</span>
                  <span role="cell" className="mono">{c.range}</span>
                  <span role="cell" className="num mono">{c.count}</span>
                </div>
              ))}
              <div className="mix-row mix-total" role="row">
                <span role="cell">All prompts</span>
                <span role="cell" className="mono">01 to 30</span>
                <span role="cell" className="num mono">{total}</span>
              </div>
            </div>
          </div>

          <div className="analysis-recipe">
            <p className="label">The recipe, point by point</p>
            <ol className="recipe">
              {notes.recipe.map(([title, text], i) => (
                <li key={title}>
                  <span className="recipe-num">{String(i + 1).padStart(2, "0")}</span>
                  <span><strong>{title}.</strong> {text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="analysis-lede">{notes.fakeIntro}</p>

        <div className="groups">
          {notes.groups.map((g, gi) => {
            const gm = GROUP_META[g.slug];
            return (
              <motion.article
                className="group"
                key={g.slug}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.6, ease }}
              >
                <header className="group-head">
                  <span className="group-index">{String(gi + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="group-title">{g.label}</h3>
                    <p className="group-range">{g.range}</p>
                  </div>
                </header>
                {g.intro && <p className="body-p group-intro">{g.intro}</p>}

                {g.items ? (
                  <>
                    <div className="group-cards">
                      {g.items.map(([title, text]) => (
                        <div className="mini-card" key={title}>
                          <h4>{title}</h4>
                          <p>{text}</p>
                        </div>
                      ))}
                    </div>
                    <div className="verdict verdict-check">
                      <p className="label">What to check</p>
                      <p>{g.check}</p>
                    </div>
                  </>
                ) : (
                  <div className="verdict-grid">
                    <div className="verdict verdict-honest">
                      <p className="label">{gm.label}</p>
                      <p>{g.honest}</p>
                    </div>
                    <div className="verdict verdict-fake">
                      <p className="label">{gm.fake}</p>
                      <p>{g.faked}</p>
                    </div>
                    <div className="verdict verdict-check">
                      <p className="label">What to check</p>
                      <p>{g.check}</p>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        <div className="analysis-bottom">
          <div className="panel">
            <p className="label">Using the prompts</p>
            <h3 className="panel-title">Five steps from paste to check</h3>
            <ol className="steps">
              {notes.using.map((step, i) => (
                <li key={step}>
                  <span className="step-num">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="panel panel-quiet">
            <p className="label">Limits of this collection</p>
            <h3 className="panel-title">Stated plainly</h3>
            <ul className="limits">
              {notes.limits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
