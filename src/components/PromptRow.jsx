import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import PromptBody from "./PromptBody.jsx";
import { VOICES } from "../lib/groq.js";
import { copyText } from "../lib/clipboard.js";
import { IconCheck, IconChevron, IconCopy, IconPlay, IconStop } from "./Icons.jsx";

const ease = [0.22, 1, 0.36, 1];

export default function PromptRow({
  prompt,
  index,
  open,
  onToggle,
  onTag,
  speech,
  voice,
  onVoice,
  notify,
  scrollOnOpen
}) {
  const [copied, setCopied] = useState(false);
  const headerRef = useRef(null);
  const owner = `prompt-${prompt.id}`;
  const isSpeaking = speech.state.owner === owner && (speech.state.status === "loading" || speech.state.status === "playing");
  const speechError = speech.state.owner === owner && speech.state.status === "error" ? speech.state.error : "";

  useEffect(() => {
    if (open && scrollOnOpen && headerRef.current) {
      const id = window.setTimeout(() => {
        headerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return () => window.clearTimeout(id);
    }
  }, [open, scrollOnOpen]);

  useEffect(() => {
    if (!copied) return undefined;
    const id = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    const ok = await copyText(prompt.prompt);
    if (ok) {
      setCopied(true);
      notify("Prompt copied to clipboard");
    } else {
      notify("Copy failed. Select the prompt text and copy it by hand.");
    }
  };

  const toggleSpeech = () => {
    if (isSpeaking) {
      speech.stop();
    } else {
      speech.speak({ owner, text: prompt.prompt, voice });
    }
  };

  const progress = isSpeaking && speech.state.total > 0
    ? `Clip ${Math.min(speech.state.current + 1, speech.state.total)} of ${speech.state.total}`
    : "";

  return (
    <motion.li
      layout="position"
      className={`prompt-row ${open ? "is-open" : ""}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.32, ease }}
    >
      <span className="row-anchor" id={`prompt-${prompt.number}`} ref={headerRef} />
      <button
        type="button"
        className="row-head"
        aria-expanded={open}
        aria-controls={`body-${prompt.id}`}
        onClick={() => onToggle(open ? "" : String(prompt.id))}
      >
        <span className="row-num">{prompt.number}</span>
        <span className="row-main">
          <span className="row-title">{prompt.title}</span>
          <span className="row-desc">{prompt.description}</span>
          <span className="row-tags">
            <span className="row-cat">{prompt.categoryLabel}</span>
            {prompt.tags.map((tag) => (
              <span className="tag tag-sm" key={tag}>{tag}</span>
            ))}
          </span>
        </span>
        <span className="row-side">
          <span className="row-chars">{prompt.chars.toLocaleString("en-US")} chars</span>
          <span className="row-chevron" aria-hidden="true"><IconChevron /></span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            id={`body-${prompt.id}`}
            className="row-body-wrap"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { duration: 0.46, ease }, opacity: { duration: 0.3, ease } }}
          >
            <div className="row-body">
              <div className="row-toolbar">
                <div className="row-toolbar-main">
                  <button type="button" className={`btn btn-primary btn-sm ${copied ? "is-done" : ""}`} onClick={copy}>
                    {copied ? <IconCheck /> : <IconCopy />}
                    {copied ? "Copied" : "Copy prompt"}
                  </button>
                  <button
                    type="button"
                    className={`btn btn-ghost btn-sm ${isSpeaking ? "is-active" : ""}`}
                    onClick={toggleSpeech}
                  >
                    {isSpeaking ? <IconStop /> : <IconPlay />}
                    {isSpeaking ? "Stop" : "Listen"}
                  </button>
                  <label className="voice-pick">
                    <span className="sr-only">Voice for reading aloud</span>
                    <select value={voice} onChange={(e) => onVoice(e.target.value)} disabled={isSpeaking}>
                      {VOICES.map((v) => (
                        <option key={v.id} value={v.id}>{v.label}</option>
                      ))}
                    </select>
                  </label>
                  <span className="row-progress" role="status" aria-live="polite">
                    {isSpeaking
                      ? speech.state.status === "loading"
                        ? "Preparing audio..."
                        : `Reading aloud, ${progress}`
                      : ""}
                  </span>
                </div>
                <div className="row-facts">
                  <span>{prompt.chars.toLocaleString("en-US")} characters</span>
                  <span>{prompt.words.toLocaleString("en-US")} words</span>
                  <span>Prompt {prompt.number} of 30</span>
                </div>
              </div>

              {speechError && (
                <p className="inline-error" role="alert">{speechError}</p>
              )}

              <PromptBody text={prompt.prompt} />

              <div className="row-foot">
                <p className="row-outcome">
                  <span className="label">The outcome</span>
                  {prompt.outcome}
                </p>
                <button type="button" className="text-btn" onClick={() => onToggle("")}>
                  Collapse <IconChevron style={{ transform: "rotate(180deg)" }} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
