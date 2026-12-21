import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import PromptBody from "./PromptBody.jsx";
import { GENERATOR_EXAMPLES, SYSTEM_PROMPT } from "../lib/peterRules.js";
import {
  MODEL_STORAGE,
  MODELS,
  VOICE_STORAGE,
  VOICES,
  generatePrompt,
  loadSetting,
  maskKey,
  saveSetting
} from "../lib/groq.js";
import { copyText } from "../lib/clipboard.js";
import { IconArrow, IconCheck, IconChevron, IconCopy, IconPlay, IconSpark, IconStop } from "./Icons.jsx";

const ease = [0.22, 1, 0.36, 1];
const OWNER = "studio";

export default function Studio({ apiKey, onOpenKey, speech, voice, onVoice, notify }) {
  const [idea, setIdea] = useState("");
  const [model, setModel] = useState(() => loadSetting(MODEL_STORAGE, MODELS[0].id));
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("idle"); // idle | generating | done | error
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const abortRef = useRef(null);
  const resultRef = useRef(null);

  const isSpeaking = speech.state.owner === OWNER && (speech.state.status === "loading" || speech.state.status === "playing");
  const speechError = speech.state.owner === OWNER && speech.state.status === "error" ? speech.state.error : "";

  useEffect(() => {
    if (model !== MODELS[0].id && !MODELS.some((m) => m.id === model)) setModel(MODELS[0].id);
  }, [model]);

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    if (!copied) return undefined;
    const id = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(id);
  }, [copied]);

  const changeModel = (value) => {
    setModel(value);
    saveSetting(MODEL_STORAGE, value);
  };

  const generate = async () => {
    const text = idea.trim();
    if (!text) {
      setError("Describe the scene you want first. One sentence is enough to start.");
      setStatus("error");
      return;
    }
    if (!apiKey) {
      setError("No Groq API key saved yet. Add your free key to generate prompts.");
      setStatus("error");
      onOpenKey();
      return;
    }
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    speech.stop();
    setError("");
    setResult("");
    setCopied(false);
    setStatus("generating");
    let partial = "";
    try {
      const finalText = await generatePrompt({
        idea: text,
        model,
        systemPrompt: SYSTEM_PROMPT,
        signal: controller.signal,
        onDelta: (full) => {
          partial = full;
          setResult(full);
        }
      });
      setResult(finalText);
      setStatus("done");
      notify("New prompt written by Groq");
    } catch (err) {
      if (err?.name === "AbortError") {
        if (partial.trim()) {
          setResult(partial.trim());
          setStatus("done");
        } else {
          setStatus("idle");
        }
        return;
      }
      setError(err?.message || "The request failed. Try again.");
      setStatus(partial.trim() ? "done" : "error");
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  };

  const stopGenerating = () => {
    abortRef.current?.abort();
  };

  const copy = async () => {
    if (!result) return;
    const ok = await copyText(result);
    if (ok) {
      setCopied(true);
      notify("Generated prompt copied to clipboard");
    } else {
      notify("Copy failed. Select the text and copy it by hand.");
    }
  };

  const toggleSpeech = () => {
    if (!result) return;
    if (isSpeaking) speech.stop();
    else speech.speak({ owner: OWNER, text: result, voice });
  };

  const clear = () => {
    abortRef.current?.abort();
    speech.stop();
    setResult("");
    setError("");
    setStatus("idle");
  };

  const chars = result.length;
  const words = result.trim() ? result.trim().split(/\s+/).length : 0;
  const inRange = chars >= 5600 && chars <= 7000;
  const generating = status === "generating";

  return (
    <section className="section studio" id="studio">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow"><span className="eyebrow-num">04</span> Prompt studio</p>
          <h2 className="section-title">Describe it. <em>Groq writes the prompt.</em></h2>
          <p className="section-lede">
            Type the scene you want in plain words. The request goes straight from this page to the
            Groq Cloud API with the Peter GPT rules as the system prompt, and a new prompt streams
            back in the same shape as the 30 above. The key stays in this browser.
          </p>
        </div>

        <div className="studio-grid">
          <div className="studio-form panel">
            <div className="studio-status">
              <span className={`key-state ${apiKey ? "is-set" : ""}`}>
                <span className="key-state-dot" aria-hidden="true" />
                {apiKey ? `Groq key saved in this browser (${maskKey(apiKey)})` : "No Groq key saved yet"}
              </span>
              <button type="button" className="text-btn" onClick={onOpenKey}>
                {apiKey ? "Change key" : "Add key"}
              </button>
            </div>

            <label className="field">
              <span className="label">The scene you want</span>
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="A black hole with a visible accretion disk and time dilation"
                rows={4}
                maxLength={600}
                spellCheck="false"
                aria-describedby="idea-hint"
              />
              <span className="field-hint" id="idea-hint">
                One or two sentences work best. Name the place, the viewpoint and what should move.
                <span className="field-count">{idea.length} / 600</span>
              </span>
            </label>

            <div className="examples">
              <span className="label">Try one</span>
              <div className="example-list">
                {GENERATOR_EXAMPLES.map((ex) => (
                  <button type="button" className="example" key={ex} onClick={() => setIdea(ex)}>
                    {ex}
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-controls">
              <label className="sort studio-model">
                <span className="sr-only">Groq model</span>
                <select value={model} onChange={(e) => changeModel(e.target.value)} disabled={generating}>
                  {MODELS.map((m) => (
                    <option key={m.id} value={m.id}>{m.label}: {m.note}</option>
                  ))}
                </select>
              </label>
              <label className="sort studio-model">
                <span className="sr-only">Voice for reading aloud</span>
                <select
                  value={voice}
                  onChange={(e) => {
                    onVoice(e.target.value);
                    saveSetting(VOICE_STORAGE, e.target.value);
                  }}
                  disabled={isSpeaking}
                >
                  {VOICES.map((v) => (
                    <option key={v.id} value={v.id}>Voice: {v.label}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="studio-actions">
              {generating ? (
                <button type="button" className="btn btn-primary" onClick={stopGenerating}>
                  <IconStop /> Stop generating
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={generate}>
                  <IconSpark /> {result ? "Write another prompt" : "Generate prompt"}
                </button>
              )}
              {result && !generating && (
                <button type="button" className="btn btn-ghost" onClick={clear}>Clear</button>
              )}
            </div>

            {!apiKey && (
              <p className="notice">
                Free key needed once. Create one at console.groq.com/keys, then paste it with the
                Add key button. It is stored only in this browser and never leaves it except to call
                Groq.
              </p>
            )}

            <div className="rules-toggle">
              <button
                type="button"
                className="text-btn"
                aria-expanded={showRules}
                onClick={() => setShowRules((v) => !v)}
              >
                {showRules ? "Hide" : "View"} the Peter GPT rules sent with every request
                <IconChevron style={{ transform: showRules ? "rotate(180deg)" : "none", transition: "transform .3s" }} />
              </button>
              <AnimatePresence initial={false}>
                {showRules && (
                  <motion.div
                    className="rules-panel-wrap"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    <pre className="rules-panel">{SYSTEM_PROMPT}</pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="studio-output panel" ref={resultRef} aria-live="polite">
            <div className="output-head">
              <div>
                <p className="label">Generated prompt</p>
                <p className="output-meta">
                  {result
                    ? `${chars.toLocaleString("en-US")} characters, ${words.toLocaleString("en-US")} words`
                    : "Waiting for an idea"}
                </p>
              </div>
              {result && (
                <span className={`range-badge ${inRange ? "is-ok" : "is-off"}`}>
                  {inRange ? "Inside the collection range" : "Outside 5,600 to 7,000 range"}
                </span>
              )}
            </div>

            {!result && !generating && !error && (
              <div className="output-empty">
                <div className="output-orbit" aria-hidden="true">
                  <span />
                </div>
                <p className="output-empty-title">A new prompt will appear here.</p>
                <p className="output-empty-text">
                  It follows the same 13 rules: a named opening image, a banned list, countable
                  goals, one signature system and material, at least five moving systems, strict
                  controls, a performance contract and a closing line of feeling.
                </p>
              </div>
            )}

            {generating && !result && (
              <div className="output-loading">
                <span className="skeleton-line" />
                <span className="skeleton-line" style={{ width: "86%" }} />
                <span className="skeleton-line" style={{ width: "64%" }} />
                <p className="output-loading-text">Groq is drafting the prompt...</p>
              </div>
            )}

            {(result || generating) && (
              <>
                <div className="output-toolbar">
                  <button type="button" className={`btn btn-primary btn-sm ${copied ? "is-done" : ""}`} onClick={copy} disabled={!result}>
                    {copied ? <IconCheck /> : <IconCopy />}
                    {copied ? "Copied" : "Copy prompt"}
                  </button>
                  <button
                    type="button"
                    className={`btn btn-ghost btn-sm ${isSpeaking ? "is-active" : ""}`}
                    onClick={toggleSpeech}
                    disabled={generating || !result}
                  >
                    {isSpeaking ? <IconStop /> : <IconPlay />}
                    {isSpeaking ? "Stop" : "Listen"}
                  </button>
                  {generating && (
                    <span className="row-progress" role="status">
                      <span className="pulse-dot" aria-hidden="true" /> Streaming from Groq...
                    </span>
                  )}
                </div>

                {error && <p className="inline-error" role="alert">{error}</p>}
                {speechError && <p className="inline-error" role="alert">{speechError}</p>}

                <div className={`output-body ${generating ? "is-streaming" : ""}`}>
                  <PromptBody text={result} />
                  {generating && <span className="cursor" aria-hidden="true" />}
                </div>
              </>
            )}

            {error && !result && !generating && (
              <div className="output-error" role="alert">
                <p className="inline-error">{error}</p>
                {!apiKey && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenKey}>
                    Add Groq key <IconArrow />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <p className="studio-foot">
          The browser calls api.groq.com directly. Free plan limits apply per Groq account and
          change over time. Text uses {MODELS.map((m) => m.id).join(" or ")}. Speech uses
          canopylabs/orpheus-v1-english in short clips, because that model accepts up to 200
          characters per request.
        </p>
      </div>
    </section>
  );
}
