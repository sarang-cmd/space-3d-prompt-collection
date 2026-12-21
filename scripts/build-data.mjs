// Builds src/data/collection.json from the repo root files.
// Reads README.md for categories and short descriptions, and prompts.json for
// the exact prompt text. prompts.json is never modified.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const readme = readFileSync(resolve(root, "README.md"), "utf8");
const source = JSON.parse(readFileSync(resolve(root, "prompts.json"), "utf8"));

// Categories follow the "Prompt mix" table in ANALYSIS.md and the section
// order of README.md (Space Visualizations I, Hail Mary, Space Visualizations
// II, Honest Physics Simulations, Other Ambitious Space Scenes).
const SECTIONS = [
  { heading: "Space Visualizations I", slug: "visualizations", ids: [1, 10] },
  { heading: "Project Hail Mary Inspired", slug: "hail-mary", ids: [11, 16] },
  { heading: "Space Visualizations II", slug: "visualizations", ids: [17, 19] },
  { heading: "Honest Physics Simulations", slug: "physics", ids: [20, 25] },
  { heading: "Other Ambitious Space Scenes", slug: "scenes", ids: [26, 30] }
];

const CATEGORIES = [
  {
    slug: "visualizations",
    label: "Space Visualizations",
    short: "Visualizations",
    range: "01 to 10, 17 to 19",
    count: 13,
    blurb: "Nebulae, rings, stars and other places shown at a scale the eye can hold."
  },
  {
    slug: "hail-mary",
    label: "Project Hail Mary Inspired",
    short: "Hail Mary",
    range: "11 to 16",
    count: 6,
    blurb: "Original scenes built from the ideas and places of the film. No text or dialogue is used."
  },
  {
    slug: "physics",
    label: "Honest Physics Simulations",
    short: "Physics",
    range: "20 to 25",
    count: 6,
    blurb: "Live formulas, units and readouts behind every picture. What is scaled is named."
  },
  {
    slug: "scenes",
    label: "Other Ambitious Space Scenes",
    short: "Other scenes",
    range: "26 to 30",
    count: 5,
    blurb: "Quiet portraits and plausible designs, from a lightsail to the pale blue dot."
  }
];

const blockPattern =
  /<summary><strong>(\d{2})\.\s*(.*?)<\/strong><\/summary>\s*\n\n(.*?)\n\n```text\n([\s\S]*?)\n```\s*\n<\/details>/g;

const blocks = [...readme.matchAll(blockPattern)].map((m) => ({
  id: Number(m[1]),
  title: m[2].trim(),
  description: m[3].trim(),
  prompt: m[4].trim()
}));

if (blocks.length !== 30) {
  throw new Error(`Expected 30 prompt blocks in README.md, found ${blocks.length}`);
}
if (source.prompts.length !== 30) {
  throw new Error(`Expected 30 prompts in prompts.json, found ${source.prompts.length}`);
}

const sectionFor = (id) => SECTIONS.find((s) => id >= s.ids[0] && id <= s.ids[1]);

// Tags are picked from the prompt text itself, rarest first, so each prompt
// gets a small set that describes how a scene is built.
const TAG_RULES = [
  { tag: "Ballistic motion", pattern: /\bballistic\b/i },
  { tag: "Hard light", pattern: /hard (?:sunlight|light|shadow)/i },
  { tag: "Thermal view", pattern: /\b(?:thermal|infrared)\b/i },
  { tag: "Relativity", pattern: /\b(?:relativistic|redshift|time dilation|aberration|doppler|lensing|geodesic)\b/i },
  { tag: "Live readouts", pattern: /\breadout/i },
  { tag: "Magnetic fields", pattern: /\b(?:magnetosphere|magnetic field|magnetic axis|dipole|flux rope)\b/i },
  { tag: "Gravity model", pattern: /\bgravity\b/i },
  { tag: "Volumetrics", pattern: /\bvolumetric/i },
  { tag: "Cutaway", pattern: /\bcutaway\b/i },
  { tag: "GPU particles", pattern: /GPU[- ](?:driven )?particles?/i },
  { tag: "Shaders", pattern: /\bshader/i },
  { tag: "Instancing", pattern: /\binstanc/i }
];

const prompts = blocks.map((b) => {
  const data = source.prompts[b.id - 1];
  if (!data) throw new Error(`Missing prompt ${b.id} in prompts.json`);
  if (data.prompt.trim() !== b.prompt) {
    // prompts.json is the source of truth for the text.
    console.warn(`Note: prompt ${b.id} text differs from README.md; using prompts.json`);
  }
  const prompt = data.prompt;
  const section = sectionFor(b.id);
  const category = CATEGORIES.find((c) => c.slug === section.slug);
  const tags = TAG_RULES.filter((r) => r.pattern.test(prompt))
    .map((r) => r.tag)
    .slice(0, 4);
  if (tags.length < 3) tags.push("Procedural scene");

  const outcomeMatch = prompt.match(/The outcome:\s*([^\n]+)/);
  const outcome = outcomeMatch ? outcomeMatch[1].trim().replace(/\.$/, "") + "." : "";

  return {
    id: b.id,
    number: String(b.id).padStart(2, "0"),
    title: data.title,
    category: section.slug,
    categoryLabel: category.label,
    description: b.description,
    prompt,
    chars: prompt.length,
    words: prompt.split(/\s+/).filter(Boolean).length,
    tags,
    outcome
  };
});

const sections = CATEGORIES.map((c) => ({
  ...c,
  promptIds: prompts.filter((p) => p.category === c.slug).map((p) => p.id)
}));

const allTags = [...new Set(prompts.flatMap((p) => p.tags))];
const lengths = prompts.map((p) => p.chars);

const collection = {
  meta: {
    title: "Sarang's Space 3D Prompt Collection",
    total: prompts.length,
    categories: sections,
    tags: allTags,
    minChars: Math.min(...lengths),
    maxChars: Math.max(...lengths),
    totalChars: lengths.reduce((a, b) => a + b, 0)
  },
  prompts
};

const outDir = resolve(root, "src", "data");
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "collection.json"), JSON.stringify(collection, null, 2) + "\n");
console.log(
  `Wrote src/data/collection.json: ${prompts.length} prompts, ${allTags.length} tags, ` +
    `${collection.meta.minChars} to ${collection.meta.maxChars} characters.`
);
