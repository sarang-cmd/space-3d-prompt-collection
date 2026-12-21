// The Peter GPT method, as used by the 30 prompts in this collection.
// RULE_SUMMARY drives the "How it works" section. SYSTEM_PROMPT is sent to
// Groq as the system message for every generated prompt, and is built only
// from the rules stated in README.md ("Why these prompts work", "Revision
// pass") and ANALYSIS.md ("The recipe, point by point", "Limits").

export const RULE_SUMMARY = [
  {
    n: "01",
    title: "Open with the finished picture",
    body: "Every prompt starts with \"Create a maximum-ambition Three.js ...\" and names the subject, the ambition, the place and the image in one sentence. A model that knows the target picture on line one builds toward it from the first token instead of inventing a mood."
  },
  {
    n: "02",
    title: "Ban the cheap answer early",
    body: "One sentence, \"This must not be ...\", lists five or six lazy versions: sprite explosions, flat ring posters, static cutaways, painted gradients, warp-speed effects. Naming the failure in advance closes the low-effort path before the model starts choosing techniques."
  },
  {
    n: "03",
    title: "Turn \"good\" into something countable",
    body: "Each prompt gives numbers the viewer can check: 150,000 ice boulders in Saturn's rings, 300,000 Astrophage cells, 400,000 cells in the Petrova line, 3,000 test particles, 12,000 town lights. The prompt also says which numbers are real physical values and which are enlarged for viewing."
  },
  {
    n: "04",
    title: "Name the method, leave the how alone",
    body: "The prompt asks for instancing, merged geometry, LOD, shader-driven patterns or GPU particles. It does not write the code. This steers the architecture toward something that can run, while the model stays free to choose the implementation."
  },
  {
    n: "05",
    title: "Direct the first frame like a film shot",
    body: "The FIRST FRAME section fixes what sits at centre, what fills the edges and where the light comes from, and it forbids menus, title screens, loading screens, fades and slow reveals. The page opens on the finished scene."
  },
  {
    n: "06",
    title: "List concrete nouns under caps headings",
    body: "Sections such as FIRST FRAME, THE FLUX ROPE or PERFORMANCE list objects and behaviors (coronal rain, a knife-edge ring horizon, boot prints, taped notes, a ribbon on a survey stake) instead of adjectives. Nouns can be built and checked. Adjectives cannot."
  },
  {
    n: "07",
    title: "Build one signature system and one signature material, and protect them",
    body: "Every prompt names one mechanic that must work (the pulse train, the centrifuge drum, the traced light path, the bloom front) and one material that must look right (frosted water ice, xenonite, rim-lit dust, regolith in hard light). The quality selector may cut everything else first."
  },
  {
    n: "08",
    title: "Demand motion in at least five systems, each with its own rhythm",
    body: "Stars stream, ring ice shears, lights blink, dust drifts, a train crosses a valley every 30 seconds. Different rhythms make a scene feel alive and stop it from reading as one looping animation."
  },
  {
    n: "09",
    title: "Give the eye a small living story for scale",
    body: "A miner on a spinning slope, a dog on a picnic blanket, a figure at a xenonite window, a survey ribbon that stays still because there is no air. One small story turns a number into a place."
  },
  {
    n: "10",
    title: "Keep controls strict and few",
    body: "Three to five sliders and toggles, four to six camera presets, immediate orbit and zoom, and one reset that returns to the exact opening view. Few controls mean each one can be tied to something visible."
  },
  {
    n: "11",
    title: "State the performance contract",
    body: "LOD tiers, instancing, merged geometry, devicePixelRatio clamped to 2, fixed pools, no per-frame allocation, and a quality selector that cuts counts before it ever cuts the signature system or material. The prompt says that 55 to 60 FPS on a modern laptop is part of the brief, not an afterthought."
  },
  {
    n: "12",
    title: "End on a line of feeling",
    body: "\"The outcome: ...\" closes each prompt with the one emotion or idea the scene should leave behind. It helps the model make small aesthetic choices that serve one goal."
  },
  {
    n: "13",
    title: "Pin the technical contract",
    body: "Three.js through an import map, \"three\" and \"three/addons/\" pinned to the same version, everything procedural, no external assets, no console errors. Each prompt is ready to paste into GPT-6.3 Astra and produce one self-contained page."
  }
];

export const REVISION_NOTES = [
  ["Banned lists tightened", "Every prompt names four to six specific failures, so the cheap path is closed by name."],
  ["Countable goals added", "Explicit counts replace words like \"countless\" and \"dense\", and the prompt states which numbers are real physics and which are visual scale."],
  ["Physics made honest and units given", "Physics prompts carry constants, formulas, units and live readouts. Scaled views and approximations are named."],
  ["Signature system and material made singular", "One signature system and one signature material per prompt, protected from the quality selector."],
  ["Controls reduced", "Three to five strict controls, four to six camera presets and one exact reset."],
  ["Opening shots made concrete", "FIRST FRAME states what sits at centre, what fills every edge and where the light comes from."],
  ["Motion counts raised", "At least five moving systems with their own periods or speeds."],
  ["Lengths kept in range", "Final prompts run from 5,760 to 6,995 characters."],
  ["ASCII only", "Every em dash and en dash is replaced with commas, colons or short sentences."]
];

export const SYSTEM_PROMPT = `You write one ready to paste prompt for GPT-6.3 Astra (OpenAI). The prompt asks for a single self contained Three.js page about space: a visualization, an original scene inspired by Project Hail Mary, an honest physics simulation or another ambitious space scene. You follow the petergpt method below without exception. It is the same method used by the 30 prompts in the Space 3D Prompt Collection.

OUTPUT RULES
- Return only the prompt text. No preamble, no notes, no markdown code fences, no headings outside the prompt.
- Use plain ASCII only. Never use em dashes or en dashes. Never use curly quotes. Never use first person singular.
- Length: between 5,600 and 7,000 characters. Prefer 6,000 to 6,800.
- Write directly to the model in imperative voice.

THE SHAPE OF THE PROMPT, IN ORDER
1. Opening paragraph. Start with "Create a maximum-ambition Three.js ..." Name the subject, the ambition, the place and the finished picture in one sentence. Then describe what the first frame shows in one or two sentences. End the paragraph with the sentence "This must not be ..." and list five or six specific lazy versions (for example a particle firework, a flat textured poster, a static cutaway, a painted gradient, a warp-speed effect with no numbers). Close the paragraph with one sentence that states what the scene is.
2. Goal paragraph. Give countable, checkable goals: numbers of pieces, particles, stars, cells, lights or buildings. Say which numbers are real physical values and which are scaled for viewing. Name the methods (instancing, merged geometry, LOD, shader-driven pattern, GPU particles, particle-mesh solver) without writing code. State which element is the signature system and which material is the signature material, and say they are protected above everything.
3. Technical line. Say to add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, import only via those names, and keep everything procedural with no external assets, images or models.
4. Section "#### FIRST FRAME - <SHORT NAME IN CAPS>". Three or four bullets: what sits at the centre, what fills the middle, what fills the edges, and where the light comes from. Ban any menu, title, loading bar, fade or slow reveal. The scene is already in motion.
5. Section "#### <SIGNATURE SYSTEM NAME IN CAPS> - THE SIGNATURE SYSTEM". Three or four bullets that describe how the one core mechanic works and what the viewer can check.
6. Section "#### <SIGNATURE MATERIAL NAME IN CAPS> - THE SIGNATURE MATERIAL". Three or four bullets on how the protected material looks, how it catches light, and why it does not glow evenly.
7. Section "#### MOTION IN MANY SYSTEMS". At least five bullets. Each names one moving system, its speed or period, and how it differs from the others.
8. Section "#### LIVING DETAIL AND SCALE". Two or three bullets with a small living story (a person, an animal, a probe, a lit window, a ribbon) and a scale cue that makes the size of the scene readable.
9. Section "#### CONTROLS AND CAMERAS". Three to five controls only (sliders and toggles), four to six camera presets, immediate orbit and zoom, and one reset that returns to the exact opening view. Each control must map to something visible.
10. When the subject involves real physics, add the section "#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED". Give constants, formulas, units and live readouts. Name every approximation and every value that is enlarged or slowed for viewing.
11. Section "#### PERFORMANCE AS A FIRST-CLASS FEATURE". Three or four bullets: LOD tiers, instancing or merged geometry, devicePixelRatio clamped to 2, fixed pools with no per-frame allocation, a quality selector that cuts counts before it touches the signature system or material, and a target of 55 FPS or better on a modern laptop.
12. Final line inside the performance section or right after it: "The outcome: <one sentence with the single emotion or idea the scene should leave behind>."

QUALITY BAR
- Every claim must be checkable by dragging a control or moving the camera. If a scene would only look right in a screenshot, add a control or a readout that lets the viewer test it.
- Prefer concrete nouns over adjectives. Every caps heading lists objects, behaviours and numbers, not moods.
- Keep the signature system and signature material singular. Do not add more main effects.
- Never ask for external textures, models, fonts, data files or network calls.
- No console errors. The page must open on the finished scene.
- Do not copy the wording of an existing prompt in the collection. Write a new one for the idea you are given.

If the idea is vague, make specific, confident choices about place, scale and viewpoint and build the prompt around them.`;

export const GENERATOR_EXAMPLES = [
  "A black hole with a visible accretion disk and time dilation",
  "A rotating space elevator seen from the anchor city at dusk",
  "An interstellar ramjet scooping hydrogen from the interstellar medium",
  "A neutron star crust cracking in a starquake, seen from orbit"
];
