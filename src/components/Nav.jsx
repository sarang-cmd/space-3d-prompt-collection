import { IconKey, IconOrbit } from "./Icons.jsx";

export default function Nav({ hasKey, onOpenKey }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="brand" href="#top" aria-label="Sarang's Space 3D Prompt Collection, back to top">
          <span className="brand-mark"><IconOrbit size={20} /></span>
          <span className="brand-name">Sarang's Space</span>
          <span className="brand-sub">3D Prompt Collection</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#collection">Collection</a>
          <a href="#method">Method</a>
          <a href="#analysis">Analysis</a>
          <a href="#studio">Studio</a>
        </nav>
        <button
          type="button"
          className={`key-chip ${hasKey ? "is-set" : ""}`}
          onClick={onOpenKey}
          aria-label={hasKey ? "Groq API key is saved. Open key settings." : "Add a Groq API key"}
        >
          <IconKey width={14} height={14} />
          <span className="key-chip-label">{hasKey ? "Key saved" : "Add Groq key"}</span>
          <span className="key-chip-dot" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
