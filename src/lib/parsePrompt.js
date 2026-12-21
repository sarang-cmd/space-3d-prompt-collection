// Splits prompt text into blocks for display: paragraphs and caps headings
// followed by bullet lists. The rendered text is identical to the source.

export function parsePrompt(text) {
  const lines = text.split("\n");
  const blocks = [];
  let paragraph = [];
  let bullets = null;

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };
  const flushBullets = () => {
    if (bullets) {
      blocks.push({ type: "list", items: bullets });
      bullets = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    const trimmed = line.trim();
    if (!trimmed) {
      flushParagraph();
      flushBullets();
      continue;
    }
    if (/^#{1,6}\s+/.test(trimmed)) {
      flushParagraph();
      flushBullets();
      blocks.push({ type: "heading", text: trimmed.replace(/^#{1,6}\s+/, "") });
      continue;
    }
    if (/^[-*]\s+/.test(trimmed)) {
      flushParagraph();
      if (!bullets) bullets = [];
      bullets.push(trimmed.replace(/^[-*]\s+/, ""));
      continue;
    }
    flushBullets();
    paragraph.push(trimmed);
  }
  flushParagraph();
  flushBullets();
  return blocks;
}

export function splitHeading(text) {
  const idx = text.indexOf(" - ");
  if (idx === -1) return { main: text, sub: "" };
  return { main: text.slice(0, idx), sub: text.slice(idx + 3) };
}
