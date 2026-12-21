import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { IconCheck, IconClose, IconKey, IconTrash } from "./Icons.jsx";
import { maskKey } from "../lib/groq.js";

export default function KeyDialog({ open, onOpenChange, apiKey, onSave, onRemove }) {
  const [value, setValue] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setValue("");
      setVisible(false);
      setError("");
    }
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    const clean = value.trim();
    if (!clean) {
      setError("Paste your Groq API key first.");
      return;
    }
    if (!clean.startsWith("gsk_")) {
      setError("Groq keys start with gsk_. Copy the whole key from console.groq.com/keys.");
      return;
    }
    if (clean.length < 20) {
      setError("That key looks too short. Copy the whole key from the Groq console.");
      return;
    }
    onSave(clean);
    setValue("");
    onOpenChange(false);
  };

  const remove = () => {
    onRemove();
    setValue("");
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog" aria-describedby="key-desc">
          <div className="dialog-head">
            <span className="dialog-icon"><IconKey size={18} /></span>
            <Dialog.Title className="dialog-title">Groq API key</Dialog.Title>
            <Dialog.Close className="icon-btn" aria-label="Close key settings">
              <IconClose />
            </Dialog.Close>
          </div>

          <Dialog.Description className="dialog-desc" id="key-desc">
            The prompt studio and the Listen button call the Groq Cloud API from your browser.
            The key is saved in this browser's local storage only. It is sent to api.groq.com as
            an Authorization header and nowhere else. It is never shown in full again, logged or
            committed.
          </Dialog.Description>

          {apiKey ? (
            <div className="key-saved">
              <span className="key-saved-dot" aria-hidden="true" />
              <span>Key saved on this device: <code>{maskKey(apiKey)}</code></span>
            </div>
          ) : (
            <div className="key-saved key-saved-empty">
              <span className="key-saved-dot" aria-hidden="true" />
              <span>No key saved on this device yet.</span>
            </div>
          )}

          <form onSubmit={submit} className="key-form">
            <label className="field">
              <span className="label">{apiKey ? "Replace key" : "Paste key"}</span>
              <div className="key-input-row">
                <input
                  type={visible ? "text" : "password"}
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="gsk_..."
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck="false"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "key-error" : undefined}
                  autoFocus
                />
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setVisible((v) => !v)}>
                  {visible ? "Hide" : "Show"}
                </button>
              </div>
            </label>
            {error && <p className="inline-error" id="key-error" role="alert">{error}</p>}

            <div className="key-actions">
              <button type="submit" className="btn btn-primary btn-sm">
                <IconCheck /> Save key
              </button>
              {apiKey && (
                <button type="button" className="btn btn-ghost btn-sm btn-danger" onClick={remove}>
                  <IconTrash /> Remove key
                </button>
              )}
            </div>
          </form>

          <div className="key-help">
            <p>
              Need a key? Open{" "}
              <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer">
                console.groq.com/keys
              </a>{" "}
              and create one. The free plan needs no payment method. Free limits apply per Groq
              account.
            </p>
            <p className="key-help-note">
              Work laptop or shared computer? Use Remove key when you finish.
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
