import { IconOrbit } from "./Icons.jsx";

const REPO = "https://github.com/sarang-cmd/space-3d-prompt-collection";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark"><IconOrbit size={20} /></span>
          <div>
            <p className="footer-name">Sarang's Space</p>
            <p className="footer-note">3D Prompt Collection. Built as a static page.</p>
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <p className="label">Source files</p>
            <a href={`${REPO}/blob/main/README.md`} target="_blank" rel="noreferrer">README.md</a>
            <a href={`${REPO}/blob/main/ANALYSIS.md`} target="_blank" rel="noreferrer">ANALYSIS.md</a>
            <a href={`${REPO}/blob/main/prompts.json`} target="_blank" rel="noreferrer">prompts.json</a>
          </div>
          <div>
            <p className="label">Privacy</p>
            <p className="footer-text">
              The Groq key lives in this browser's local storage and is sent only to api.groq.com.
              No analytics, no accounts, no server.
            </p>
          </div>
          <div>
            <p className="label">Groq models</p>
            <p className="footer-text">
              Text: openai/gpt-oss-120b. Speech: canopylabs/orpheus-v1-english. Both run on the
              Groq free plan.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
