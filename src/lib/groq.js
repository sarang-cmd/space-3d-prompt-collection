// Groq Cloud client. The key is read from localStorage at call time, sent
// only as a Bearer header to api.groq.com, and never logged or rendered.

export const KEY_STORAGE = "s3d.groq.key";
export const VOICE_STORAGE = "s3d.groq.voice";
export const MODEL_STORAGE = "s3d.groq.model";

export const GROQ_BASE = "https://api.groq.com/openai/v1";
export const TTS_MODEL = "canopylabs/orpheus-v1-english";
export const TTS_MAX_CHARS = 200;

export const MODELS = [
  { id: "openai/gpt-oss-120b", label: "GPT OSS 120B", note: "Best quality on the free plan" },
  { id: "openai/gpt-oss-20b", label: "GPT OSS 20B", note: "Faster, lighter on tokens" }
];

export const VOICES = [
  { id: "autumn", label: "Autumn" },
  { id: "diana", label: "Diana" },
  { id: "hannah", label: "Hannah" },
  { id: "austin", label: "Austin" },
  { id: "daniel", label: "Daniel" },
  { id: "troy", label: "Troy" }
];

export function loadKey() {
  try {
    const value = localStorage.getItem(KEY_STORAGE);
    return value && value.trim() ? value.trim() : "";
  } catch {
    return "";
  }
}

export function saveKey(key) {
  const clean = (key || "").trim();
  try {
    if (clean) localStorage.setItem(KEY_STORAGE, clean);
    else localStorage.removeItem(KEY_STORAGE);
  } catch {
    // Storage can be blocked in private modes. The session still works.
  }
  return clean;
}

export function maskKey(key) {
  if (!key) return "";
  const tail = key.slice(-4);
  return `gsk_...${tail}`;
}

export function loadSetting(name, fallback) {
  try {
    return localStorage.getItem(name) || fallback;
  } catch {
    return fallback;
  }
}

export function saveSetting(name, value) {
  try {
    localStorage.setItem(name, value);
  } catch {
    // Ignore storage errors.
  }
}

export class GroqError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "GroqError";
    this.status = status;
  }
}

async function readError(response) {
  let detail = "";
  try {
    const data = await response.json();
    detail = data?.error?.message || data?.message || "";
  } catch {
    // Body was not JSON.
  }
  const status = response.status;
  let message;
  if (status === 401) {
    message = "Groq rejected the API key. Check the key and save it again.";
  } else if (status === 403) {
    message = "This Groq key does not have access to that model. Try another model or check the key.";
  } else if (status === 429) {
    message = "Groq rate limit reached. Wait a minute and try again, or check the limit on your Groq plan.";
  } else if (status === 413) {
    message = "The request is too large for this model.";
  } else if (status >= 500) {
    message = "Groq had a server error. Try again in a moment.";
  } else {
    message = detail ? `Groq returned an error: ${detail}` : `Groq returned an error (${status}).`;
  }
  return new GroqError(message, status);
}

function requireKey() {
  const key = loadKey();
  if (!key) {
    throw new GroqError("No Groq API key saved yet. Add your key first.", 0);
  }
  return key;
}

function cleanGenerated(text) {
  let out = text.trim();
  const fence = out.match(/^```[a-zA-Z]*\n([\s\S]*?)\n```$/);
  if (fence) out = fence[1].trim();
  return out;
}

// Streams a new prompt from Groq chat completions. Calls onDelta with the
// full text so far. Returns the final cleaned text.
export async function generatePrompt({ idea, model, systemPrompt, signal, onDelta }) {
  const key = requireKey();
  const body = {
    model,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: idea }
    ],
    stream: true,
    max_completion_tokens: 2600,
    reasoning_effort: "low",
    temperature: 0.65
  };

  let response;
  try {
    response = await fetch(`${GROQ_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`
      },
      body: JSON.stringify(body),
      signal
    });
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    throw new GroqError("Could not reach Groq. Check your internet connection and try again.", 0);
  }

  if (!response.ok) throw await readError(response);
  if (!response.body) throw new GroqError("Groq returned an empty response.", 0);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let full = "";

  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let index;
      while ((index = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, index).trim();
        buffer = buffer.slice(index + 1);
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;
        try {
          const json = JSON.parse(payload);
          if (json?.error) {
            throw new GroqError(json.error.message || "Groq stopped the request.", response.status);
          }
          const delta = json?.choices?.[0]?.delta?.content;
          if (delta) {
            full += delta;
            onDelta?.(full);
          }
        } catch (err) {
          if (err instanceof GroqError) throw err;
          // Ignore partial JSON lines.
        }
      }
    }
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    if (err instanceof GroqError) throw err;
    throw new GroqError("The connection to Groq was interrupted. Try again.", 0);
  }

  const finalText = cleanGenerated(full);
  if (!finalText) {
    throw new GroqError("Groq returned no text. Try again, or pick the other model.", 0);
  }
  return finalText;
}

// Turns plain prompt text into speech sized pieces. Orpheus accepts at most
// 200 characters per request, so the text is split on sentences and then on
// word boundaries. Markdown markers and headings are removed for reading.
export function toSpeechText(prompt) {
  return prompt
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      if (/^#{1,6}\s/.test(trimmed)) {
        const heading = trimmed.replace(/^#{1,6}\s+/, "");
        const nice = heading.includes(" - ")
          ? heading.replace(/\s+-\s+/, ": ")
          : heading;
        return nice.charAt(0) + nice.slice(1).toLowerCase() + ".";
      }
      if (trimmed.startsWith("- ")) return trimmed.slice(2);
      return trimmed;
    })
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .replace(/[""'']/g, "'")
    .replace(/[^\x20-\x7E]/g, " ")
    .trim();
}

export function splitForSpeech(text, limit = TTS_MAX_CHARS) {
  const sentences = text.match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g) || [text];
  const chunks = [];
  let current = "";

  const pushWords = (sentence) => {
    if (sentence.length <= limit) {
      if ((current + " " + sentence).trim().length <= limit) {
        current = (current + " " + sentence).trim();
      } else {
        if (current) chunks.push(current);
        current = sentence.trim();
      }
      return;
    }
    if (current) {
      chunks.push(current);
      current = "";
    }
    let line = "";
    for (const word of sentence.split(/\s+/)) {
      if (word.length > limit) {
        if (line) chunks.push(line);
        line = "";
        for (let i = 0; i < word.length; i += limit) chunks.push(word.slice(i, i + limit));
        continue;
      }
      if ((line + " " + word).trim().length <= limit) {
        line = (line + " " + word).trim();
      } else {
        if (line) chunks.push(line);
        line = word;
      }
    }
    if (line) current = line;
  };

  for (const sentence of sentences) pushWords(sentence.trim());
  if (current) chunks.push(current);
  return chunks.filter(Boolean);
}

// Requests one TTS clip. Returns a Blob of WAV audio.
export async function synthesizeSpeech({ text, voice, signal }) {
  const key = requireKey();
  let response;
  try {
    response = await fetch(`${GROQ_BASE}/audio/speech`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`
      },
      body: JSON.stringify({
        model: TTS_MODEL,
        input: text,
        voice,
        response_format: "wav"
      }),
      signal
    });
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    throw new GroqError("Could not reach Groq for speech. Check your internet connection.", 0);
  }
  if (!response.ok) throw await readError(response);
  const blob = await response.blob();
  if (!blob.size) throw new GroqError("Groq returned empty audio.", 0);
  return blob;
}
