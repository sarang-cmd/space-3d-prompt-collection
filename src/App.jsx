import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import collectionData from "./data/collection.json";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Collection from "./components/Collection.jsx";
import Method from "./components/Method.jsx";
import Analysis from "./components/Analysis.jsx";
import Studio from "./components/Studio.jsx";
import Footer from "./components/Footer.jsx";
import KeyDialog from "./components/KeyDialog.jsx";
import Toast from "./components/Toast.jsx";
import { useViewState } from "./lib/useQueryState.js";
import { useSpeech } from "./lib/useSpeech.js";
import { VOICE_STORAGE, VOICES, loadKey, loadSetting, saveKey, saveSetting } from "./lib/groq.js";

export default function App() {
  const [view, update, clearFilters] = useViewState();
  const [apiKey, setApiKey] = useState(loadKey);
  const [keyOpen, setKeyOpen] = useState(false);
  const [voice, setVoice] = useState(() => {
    const saved = loadSetting(VOICE_STORAGE, "autumn");
    return VOICES.some((v) => v.id === saved) ? saved : "autumn";
  });
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(0);
  const speech = useSpeech();

  const collection = useMemo(() => collectionData, []);

  const notify = useCallback((text) => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), text });
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const onVoice = useCallback((id) => {
    setVoice(id);
    saveSetting(VOICE_STORAGE, id);
  }, []);

  const onSaveKey = useCallback((key) => {
    const clean = saveKey(key);
    setApiKey(clean);
    notify("Groq key saved in this browser");
  }, [notify]);

  const onRemoveKey = useCallback(() => {
    saveKey("");
    setApiKey("");
    speech.stop();
    notify("Groq key removed from this browser");
  }, [speech, notify]);

  return (
    <MotionConfig reducedMotion="user">
      <Nav hasKey={Boolean(apiKey)} onOpenKey={() => setKeyOpen(true)} />
      <main>
        <Hero meta={collection.meta} />
        <Collection
          collection={collection}
          view={view}
          update={update}
          clearFilters={clearFilters}
          speech={speech}
          voice={voice}
          onVoice={onVoice}
          notify={notify}
        />
        <Method />
        <Analysis meta={collection.meta} />
        <Studio
          apiKey={apiKey}
          onOpenKey={() => setKeyOpen(true)}
          speech={speech}
          voice={voice}
          onVoice={onVoice}
          notify={notify}
        />
      </main>
      <Footer />
      <KeyDialog
        open={keyOpen}
        onOpenChange={setKeyOpen}
        apiKey={apiKey}
        onSave={onSaveKey}
        onRemove={onRemoveKey}
      />
      <Toast toast={toast} />
    </MotionConfig>
  );
}
