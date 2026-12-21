import { useMemo } from "react";
import { parsePrompt, splitHeading } from "../lib/parsePrompt.js";

// Renders one full prompt. Headings become caps overlines, bullets become a
// rule-marked list, paragraphs keep the original wording.
export default function PromptBody({ text }) {
  const blocks = useMemo(() => parsePrompt(text), [text]);

  return (
    <div className="prompt-body">
      {blocks.map((block, i) => {
        if (block.type === "heading") {
          const { main, sub } = splitHeading(block.text);
          return (
            <h4 className="prompt-h" key={i}>
              <span className="prompt-h-main">{main}</span>
              {sub && <span className="prompt-h-sub">{sub}</span>}
            </h4>
          );
        }
        if (block.type === "list") {
          return (
            <ul className="prompt-list" key={i}>
              {block.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <p className="prompt-p" key={i}>
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
