import { useCallback, useEffect, useRef, useState } from "react";
import { splitForSpeech, synthesizeSpeech, toSpeechText } from "./groq.js";

// Speaks one prompt through Groq Orpheus TTS. Each clip is requested only
// when the previous one starts playing, which keeps the request rate low on
// the free plan. One player is active at a time across the whole page.
let activeStop = null;

export function stopAnySpeech() {
  if (activeStop) activeStop();
}

export function useSpeech() {
  const [state, setState] = useState({ status: "idle", owner: null, current: 0, total: 0 });
  const runRef = useRef(0);
  const abortRef = useRef(null);
  const audioRef = useRef(null);
  const urlRef = useRef(null);

  const cleanup = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    runRef.current += 1;
    cleanup();
    setState({ status: "idle", owner: null, current: 0, total: 0 });
  }, [cleanup]);

  useEffect(() => {
    activeStop = stop;
    return () => {
      if (activeStop === stop) activeStop = null;
      runRef.current += 1;
      cleanup();
    };
  }, [stop, cleanup]);

  const playChunk = useCallback((blob, run) => {
    return new Promise((resolve, reject) => {
      if (runRef.current !== run) return resolve();
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        if (urlRef.current === url) {
          URL.revokeObjectURL(url);
          urlRef.current = null;
        }
        resolve();
      };
      audio.onerror = () => reject(new Error("The browser could not play the audio clip."));
      audio.play().catch(() => reject(new Error("The browser blocked audio playback. Press play again.")));
    });
  }, []);

  const speak = useCallback(
    async ({ owner, text, voice }) => {
      stopAnySpeech();
      runRef.current += 1;
      const run = runRef.current;
      cleanup();
      const controller = new AbortController();
      abortRef.current = controller;
      const chunks = splitForSpeech(toSpeechText(text));
      if (!chunks.length) {
        setState({ status: "error", owner, current: 0, total: 0, error: "There is no text to read." });
        return;
      }
      setState({ status: "loading", owner, current: 0, total: chunks.length });
      try {
        for (let i = 0; i < chunks.length; i += 1) {
          if (runRef.current !== run) return;
          setState({ status: i === 0 ? "loading" : "playing", owner, current: i, total: chunks.length });
          const blob = await synthesizeSpeech({ text: chunks[i], voice, signal: controller.signal });
          if (runRef.current !== run) return;
          setState({ status: "playing", owner, current: i, total: chunks.length });
          await playChunk(blob, run);
        }
        if (runRef.current === run) {
          cleanup();
          setState({ status: "idle", owner: null, current: 0, total: 0 });
        }
      } catch (err) {
        if (runRef.current !== run || err?.name === "AbortError") return;
        cleanup();
        setState({
          status: "error",
          owner,
          current: 0,
          total: chunks.length,
          error: err?.message || "Speech failed. Try again."
        });
      }
    },
    [cleanup, playChunk]
  );

  return { state, speak, stop };
}
