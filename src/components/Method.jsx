import { motion } from "motion/react";
import { REVISION_NOTES, RULE_SUMMARY } from "../lib/peterRules.js";

const ease = [0.22, 1, 0.36, 1];

export default function Method() {
  return (
    <section className="section method" id="method">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow"><span className="eyebrow-num">02</span> How it works</p>
          <h2 className="section-title">The Peter GPT method</h2>
          <p className="section-lede">
            These 30 prompts share one shape, taken from the petergpt 3D prompt collection after
            reading all 63 of its prompts. Each part of the shape removes a way for a model to give
            a thin answer. Here is what each part does, in plain words.
          </p>
        </div>

        <ol className="rules">
          {RULE_SUMMARY.map((rule, i) => (
            <motion.li
              className="rule"
              key={rule.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.06, ease }}
            >
              <span className="rule-num">{rule.n}</span>
              <div className="rule-body">
                <h3>{rule.title}</h3>
                <p>{rule.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="method-grid">
          <div className="panel">
            <p className="label">The fixed skeleton</p>
            <h3 className="panel-title">What every prompt carries</h3>
            <ol className="skeleton">
              <li><span>Opening</span><em>&ldquo;Create a maximum-ambition Three.js ...&rdquo; with the subject, place and finished picture</em></li>
              <li><span>Ban</span><em>&ldquo;This must not be ...&rdquo; with five or six named cheap answers</em></li>
              <li><span>Goal</span><em>Countable targets, named methods, one signature system and one signature material</em></li>
              <li><span>Contract</span><em>Import map for &ldquo;three&rdquo; and &ldquo;three/addons/&rdquo;, all procedural, no external assets</em></li>
              <li><span>Caps headings</span><em>FIRST FRAME, signature system, signature material, MOTION IN MANY SYSTEMS, LIVING DETAIL AND SCALE, CONTROLS AND CAMERAS, honest physics where it applies, PERFORMANCE AS A FIRST-CLASS FEATURE</em></li>
              <li><span>Closing</span><em>&ldquo;The outcome: ...&rdquo; with one feeling or idea</em></li>
            </ol>
          </div>

          <div className="panel panel-quiet">
            <p className="label">Revision pass</p>
            <h3 className="panel-title">What the second draft fixed</h3>
            <ul className="revisions">
              {REVISION_NOTES.map(([title, note]) => (
                <li key={title}>
                  <strong>{title}.</strong> {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
