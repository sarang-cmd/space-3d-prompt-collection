import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "_src", "prompts")

TITLE = "Space 3D Prompt Collection - 30 Prompts for GPT-6.3 Astra"

META = [
    (1, "Supernova - The Moment a Star Tears Open", "A core-collapse supernova at shock breakout, with a turbulent ejecta shell, a visible light curve and a newborn neutron star."),
    (2, "Saturn's Rings - A Flythrough at Gravel Scale", "A low skim over Saturn's B ring, where 150,000 ice boulders and a shader ring sheet carry the scale to the horizon."),
    (3, "Solar Prominence - The Sun's Burning Loom", "A 400,000 km solar prominence as a live magnetic flux rope, with plasma threads, coronal rain and an Earth-size marker."),
    (4, "Magnetar - The Strongest Magnet in the Universe", "A magnetar portrait with a dipole magnetosphere, a starquake crack and a light cylinder drawn at its computed radius."),
    (5, "Nebula Nursery - The Pillars That Give Birth", "A star-forming pillar complex with ionized rims, Herbig-Haro jets and a twin protostar for scale."),
    (6, "Galaxy Collision - The Antennae Merger", "Two spiral galaxies in mid-merger, with tidal tails, a bridge and starburst knots grown from a restricted three-body run."),
    (7, "Asteroid Mining Claim - Inside the Rubble Pile", "A laser-cut rubble-pile asteroid with a refinery craft, a dust plume in vacuum and one miner for scale."),
    (8, "Europa's Geysers - The Plumes of the South Pole", "Europa's south pole geysers, with ballistic ice grains, tiger stripes, chaos terrain and Jupiter overhead."),
    (9, "Io - The Moon That Rains Fire", "Io's umbrella plumes, drifting lava lake plates and sulfur plains under Jupiter."),
    (10, "Pulsar - The Lighthouse at the End of the Galaxy", "A millisecond pulsar as a lighthouse, with two tilted beams, plasma sparks and a light cylinder at 76,000 km."),
    (11, "Astrophage Migration - The Dark Tide on the Sun", "Astrophage as a dark, oily tide of 300,000 cells streaming across the Sun toward a collector probe."),
    (12, "The Hail Mary - Spin Gravity in the Centrifuge", "The Hail Mary interior, built around a centrifuge drum whose spin sets the felt gravity for everything loose."),
    (13, "First Contact in the Tunnel - The Xenonite Model", "A human astronaut and a spider-like alien engineer building a xenonite ship model across a table, metre by metre."),
    (14, "Blip A - The Ship That Breathes Ammonia", "The alien ship Blip A docked to the Hail Mary, venting cold ammonia vapor beside the orange star Tau Ceti."),
    (15, "The Petrova Line - A Trail of Infrared Light Between Stars", "The Petrova line as a braided stream of 400,000 dark cells, seen in visible light and in a thermal view."),
    (16, "Taumoeba Bloom on Adrian - The Ocean That Eats the Dark", "A speculative Taumoeba bloom eating dark Astrophage slicks on the ocean world Adrian, from orbit down to a cellular lattice."),
    (17, "Titan - The Sea Under an Orange Haze", "Titan's methane sea, pebble shore and a descending parachute capsule under a layered orange haze."),
    (18, "Aurora from Low Orbit - The View from 400 Kilometers", "An aurora from 400 km, with green and red oxygen curtains over Earth's limb and a station truss in the foreground."),
    (19, "Kilonova - The Forge of Gold", "A neutron star merger, with the inspiral, a composition-coloured kilonova shell, a jet and an honest timeline."),
    (20, "Time Dilation and Gravitational Redshift - The Clock at the Bottom of the Well", "Two clocks at different depths of a neutron star gravity well, joined by a pulse train stretched by redshift."),
    (21, "Special Relativity - Flying Through the Stars at 0.99c", "Aberration and Doppler shift on a 20,000-star sky as the ship nears light speed, with live factors and readouts."),
    (22, "Cosmic Expansion and Structure Formation - The Grid That Stretches and the Web That Forms", "Cosmic expansion on a stretching comoving grid, with a light wave that redshifts as 1 / a and a web that forms by gravity."),
    (23, "Gravitational Lensing - Light Bends Around Mass", "A working gravitational lens with traced light rays and Einstein rings, plus a Schwarzschild black hole mode."),
    (24, "Three-Body Problem - The Figure-Eight Dance and Its Breaking", "A live three-body integrator: the figure-eight orbit, exact presets and a nudge that breaks it into chaos."),
    (25, "Stellar Nucleosynthesis - The Periodic Table Inside a Star", "The onion shells of a massive star, with Gamow fusion, real burning stages and an iron core that collapses."),
    (26, "Lightsail Probe - A Grain of Glass Pushed to the Stars", "A laser-pushed lightsail: a 1,000 square metre membrane rippling under a 100 GW phased beam."),
    (27, "O'Neill Cylinder - The Valley That Curves Up", "Inside an O'Neill cylinder, where a countryside curls overhead and the weather falls outward."),
    (28, "Shackleton Crater - First Sunrise at the Lunar South Pole", "First sunrise in months on the Shackleton Crater rim, with hard light, black shadow and ballistic rover dust."),
    (29, "The Comet That Breathes - Flyby of a Dirty Ice Mountain", "A comet nucleus turning in sunlight, with sun-driven jets, a green-blue coma and slow ballistic dust."),
    (30, "Voyager's Last Portrait - The Pale Blue Dot", "The last portrait from six billion kilometres out: a sunbeam, a worn probe and Earth as one pale blue point."),
]

SECTIONS = [
    ("Space Visualizations I", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
    ("Project Hail Mary Inspired", [11, 12, 13, 14, 15, 16]),
    ("Space Visualizations II", [17, 18, 19]),
    ("Honest Physics Simulations", [20, 21, 22, 23, 24, 25]),
    ("Other Ambitious Space Scenes", [26, 27, 28, 29, 30]),
]

P = {}
for n in range(1, 31):
    with open(os.path.join(SRC, "%02d.txt" % n), encoding="utf-8") as f:
        P[n] = f.read().strip("\n") + "\n"

T = {n: t for n, t, d in META}
D = {n: d for n, t, d in META}

def slug(text):
    s = text.lower()
    s = re.sub(r"[^a-z0-9 ]", "", s)
    return s.replace(" ", "-")

lengths = [len(P[n]) for n in range(1, 31)]
lo, hi = min(lengths), max(lengths)

out = []
out.append("# Space 3D Prompt Collection")
out.append("")
out.append("A presentation-order collection of 30 ready-to-paste prompts for GPT-6.3 Astra (OpenAI), all for space style 3D visualizations built with Three.js. Each entry includes the prompt title, a short description, and the full prompt text. Prompts are collapsed so the page stays browsable on GitHub; expand any title to copy the prompt.")
out.append("")
out.append("Every prompt follows the same style recipe and the same technical contract: Three.js through an import map, \"three\" and \"three/addons/\" pinned to the same version, and everything procedural with no external assets. The collection holds 13 space visualizations, 6 scenes inspired by Project Hail Mary, 6 honest physics simulations and 5 other ambitious space scenes. Prompt lengths run from " + format(lo, ",") + " to " + format(hi, ",") + " characters.")
out.append("")
out.append("## Sections")
out.append("")
out.append("| Section | Prompts | Count |")
out.append("|---|---:|---:|")
for name, nums in SECTIONS:
    out.append("| [%s](#%s) | %d-%d | %d |" % (name, slug(name), nums[0], nums[-1], len(nums)))
out.append("")
for name, nums in SECTIONS:
    out.append("### " + name)
    out.append("")
    out.append("| # | Title |")
    out.append("|---:|---|")
    for n in nums:
        out.append("| %d | [%s](#prompt-%02d) |" % (n, T[n], n))
    out.append("")
out.append("## Prompts")
out.append("")
for name, nums in SECTIONS:
    out.append("## " + name)
    out.append("")
    for n in nums:
        out.append('<a id="prompt-%02d"></a>' % n)
        out.append("")
        out.append("<details>")
        out.append("<summary><strong>%02d. %s</strong></summary>" % (n, T[n]))
        out.append("")
        out.append(D[n])
        out.append("")
        out.append("```text")
        out.append(P[n].rstrip("\n"))
        out.append("```")
        out.append("")
        out.append("</details>")
        out.append("")

WHY = """## Why these prompts work

These 30 prompts share one shape, taken from the petergpt 3D prompt collection after reading all 63 of its prompts. The shape is not decoration. Each part removes a way for a model to give a thin answer. Here is what each part does, in plain words.

1. **Open with the finished picture.** Every prompt starts with "Create a maximum-ambition Three.js ..." and names the subject, the ambition, the place and the image in one sentence. A model that knows the target picture on line one builds toward it from the first token instead of inventing a mood.

2. **Ban the cheap answer early.** One sentence, "This must not be ...", lists five or six lazy versions: sprite explosions, flat ring posters, static cutaways, painted gradients, warp-speed effects. Naming the failure in advance closes the low-effort path before the model starts choosing techniques.

3. **Turn "good" into something countable.** Each prompt gives numbers the viewer can check: 150,000 ice boulders in Saturn's rings, 300,000 Astrophage cells, 400,000 cells in the Petrova line, 3,000 test particles, 12,000 town lights. The prompt also says which numbers are real physical values and which are enlarged for viewing.

4. **Name the method, leave the how alone.** The prompt asks for instancing, merged geometry, LOD, shader-driven patterns or GPU particles. It does not write the code. This steers the architecture toward something that can run, while the model stays free to choose the implementation.

5. **Direct the first frame like a film shot.** The FIRST FRAME section fixes what sits at centre, what fills the edges and where the light comes from, and it forbids menus, title screens, loading screens, fades and slow reveals. The page opens on the finished scene.

6. **List concrete nouns under caps headings.** Sections such as FIRST FRAME, THE FLUX ROPE or PERFORMANCE list objects and behaviors (coronal rain, a knife-edge ring horizon, boot prints, taped notes, a ribbon on a survey stake) instead of adjectives. Nouns can be built and checked. Adjectives cannot.

7. **Build one signature system and one signature material, and protect them.** Every prompt names one mechanic that must work (the pulse train, the centrifuge drum, the traced light path, the bloom front) and one material that must look right (frosted water ice, xenonite, rim-lit dust, regolith in hard light). The quality selector may cut everything else first.

8. **Demand motion in at least five systems, each with its own rhythm.** Stars stream, ring ice shears, lights blink, dust drifts, a train crosses a valley every 30 seconds. Different rhythms make a scene feel alive and stop it from reading as one looping animation.

9. **Give the eye a small living story for scale.** A miner on a spinning slope, a dog on a picnic blanket, a figure at a xenonite window, a survey ribbon that stays still because there is no air. One small story turns a number into a place.

10. **Keep controls strict and few.** Three to five sliders and toggles, four to six camera presets, immediate orbit and zoom, and one reset that returns to the exact opening view. Few controls mean each one can be tied to something visible.

11. **State the performance contract.** LOD tiers, instancing, merged geometry, devicePixelRatio clamped to 2, fixed pools, no per-frame allocation, and a quality selector that cuts counts before it ever cuts the signature system or material. The prompt says that 55 to 60 FPS on a modern laptop is part of the brief, not an afterthought.

12. **End on a line of feeling.** "The outcome: ..." closes each prompt with the one emotion or idea the scene should leave behind. It helps the model make small aesthetic choices that serve one goal.

13. **Pin the technical contract.** Three.js through an import map, "three" and "three/addons/" pinned to the same version, everything procedural, no external assets, no console errors. Each prompt is ready to paste into GPT-6.3 Astra and produce one self-contained page.
"""

REV = """## Revision pass

What changed from the first draft of this collection, and why.

- **Banned lists tightened.** First drafts banned one or two lazy answers. Every prompt now names four to six specific failures (a rocket with a shiny dish, a static cutaway, a slow-motion effect with no numbers), so the cheap path is closed by name.
- **Countable goals added.** Drafts relied on words like "countless" and "dense". Every prompt now carries explicit counts and states which numbers are real physics and which are visu\nal scale.
- **Physics made honest and units given.** The six physics prompts gained a section called "THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED" with constants, formulas, units and live readouts. The figure-eight orbit now loads the exact Chenciner-Montgomery state instead of being tuned by eye. The pulsar runs at a stated slow-motion factor instead of pretending to show 625 rotations per second. The lensing prompt names the thin-lens approximation and the Schwarzschild geodesic equation, and says which is active. The kilonova separates screen minutes from real seconds to days. The Taumoeba bloom is labelled as speculative biology.
- **Signature system and material made singular.** Early drafts gave each scene three or four "main" effects. Each prompt now has one signature system and one signature material, and the quality selector protects them above all else.
- **Controls reduced.** First drafts listed 8 to 10 sliders. Every prompt now has 3 to 5 strict controls, 4 to 6 camera presets and one exact reset, so each control maps to a visible change.
- **Opening shots made concrete.** FIRST FRAME bullets now state what sits at centre, what fills every edge and where the light comes from, and they ban menus, title screens, loading screens, fades and reveals.
- **Motion counts raised.** Every prompt now runs at least five moving systems with their own periods or speeds, so no scene depends on a single animation loop.
- **Lengths trimmed into range.** The longest first drafts ran past 7,000 characters. Cuts removed repeated physics explanations and duplicate performance bullets. Final prompts run from {lo} to {hi} characters.
- **Dash cleanup.** Every em dash and en dash was replaced with commas, colons or short sentences. The check script fails on any non-ASCII character in README.md, prompts.json, ANALYSIS.md or the commit message.
- **Tone kept from the petergpt collection.** Opening "Create a maximum-ambition Three.js ...", "This must not be ...", caps section headings, compact controls and a closing "The outcome: ..." line.

## Honest limits

A strong model can fake a beautiful single frame of almost anything in this list. It can fake a nebula, a ring system, a probe and a starfield in one screenshot, and a careful viewer will not spot the shortcuts. What it cannot fake is behavior over time under a control.

- In the space visualizations, motion is largely artistic. Particle arcs, Keplerian shear, sun-driven jets and gravity-driven dust are simple enough that a model can compute them honestly. Gas mixing, turbulence and radiation transfer are illustrative, and the prompts say so where it matters.
- In the Project Hail Mary scenes, the spectacles are invented places inspired by the film's ideas. The centrifuge gravity, the gas boundary, the ballistic dust and the thermal view can be computed. The biology of Astrophage and Taumoeba is fiction, and the Taumoeba prompt states that.
- In the physics simulations, the readouts, formulas and invariants (redshift factor, Doppler factor, energy drift, scale factor, deflection angle) are checkable and can be honest. Resolution, time steps and particle counts are always compromises, and a browser cannot run a full N-body galaxy collision or a 3D neutrino supernova in real time. Each prompt names what is computed live and what is precomputed or scaled.
- In the structures and quiet scenes, engineering details (the centrifuge, the sail, the cylinder, the lunar base, the probe) are plausible designs, not certified ones. They look right and obey the stated physics where the prompt gives numbers.

The full notes, scene type by scene type, are in [ANALYSIS.md](ANALYSIS.md).
""".replace("{lo}", format(lo, ",")).replace("{hi}", format(hi, ",")).replace("visu\nal", "visual")

out.append(WHY)
out.append(REV)

FILES = """## Files

- README.md: the full collection in order, the "Why these prompts work" analysis, the revision pass and the honest limits.
- prompts.json: the same 30 prompts as data, in the same order, shaped as { "title": "...", "prompts": [ { "title": "...", "prompt": "..." } ] }.
- ANALYSIS.md: longer notes and honest limits, scene type by scene type.
"""
out.append(FILES)

README = "\n".join(out).rstrip("\n") + "\n"

DATA = {"title": TITLE, "prompts": [{"title": T[n], "prompt": P[n].rstrip("\n")} for n in range(1, 31)]}
PROMPTS_JSON = json.dumps(DATA, indent=2, ensure_ascii=False) + "\n"

AN = """# Analysis

This file holds the longer notes for the Space 3D Prompt Collection. README.md carries the prompts, the "Why these prompts work" section and the short "Revision pass". This file explains the same ideas in more depth and is honest about what a Three.js scene built from these prompts can and cannot do.

## What the collection is

30 prompts for GPT-6.3 Astra (OpenAI). Each one asks for a single self-contained Three.js page about space: a visualization, a place from the film Project Hail Mary (used only as inspiration), a real physics simulation, or another ambitious space scene. Each prompt is long on purpose, between {lo} and {hi} characters, and is written to be pasted as-is.

Prompt mix:

| Group | Prompts | Count |
|---|---|---:|
| Space visualizations | 01 to 10, 17 to 19 | 13 |
| Project Hail Mary inspired | 11 to 16 | 6 |
| Honest physics simulations | 20 to 25 | 6 |
| Other ambitious space scenes | 26 to 30 | 5 |

## The recipe, point by point

1. **Opening image.** Name the subject, the ambition and the place, then the finished picture, in one sentence.
2. **Ban the cheap answer.** "This must not be ..." lists the lazy versions before the model can pick one.
3. **Countable goal.** Replace "good" with visible counts: pieces, particles, stars, cells, lights, buildings.
4. **Name the method, not the code.** Instancing, merged geometry, LOD, shader-driven pattern, GPU particles.
5. **First frame as a film shot.** Centre, edges, light source, and no menus, titles, loading screens or reveals.
6. **Concrete nouns under caps headings.** FIRST FRAME, THE SIGNATURE SYSTEM, MOTION IN MANY SYSTEMS, PERFORMANCE.
7. **One signature system, one signature material.** Both are protected from the quality selector.
8. **At least five moving systems.** Each with its own rhythm or period.
9. **Small living stories for scale.** A person, an animal, a probe or a single lit window inside the vast scene.
10. **Strict controls.** Three to five controls, four to six camera presets, one exact reset.
11. **Performance contract.** LOD tiers, instancing, devicePixelRatio clamped to 2, quality selector, modern laptop target.
12. **Closing line of feeling.** "The outcome: ..."
13. **Technical contract.** Import map for "three" and "three/addons/" pinned to the same version, all procedural, no external assets, no console errors.

## What a strong model can and cannot fake

A strong model can make one frame look expensive almost anywhere. Particle bloom, procedural noise, fake volumetrics and additive sprites hide a lot in a screenshot. The prompts are built so that the viewer can test the scene by moving the camera and dragging the controls. That is where fakes show.

### Space visualizations (01 to 10, 17 to 19)

- **Can be honest:** orbital shear in Saturn's rings (inner particles move faster), ballistic ice grains and volcanic plumes under a stated gravity, sun-driven jet activity on a comet, a moving terminator on the Moon, ring and moon shadows, a light cylinder computed from the spin period, a pulsar beam sweeping on a tilted magnetic axis.
- **Can be faked convincingly:** nebula pillars, supernova mixing fingers, galaxy tidal tails and aurora ribbons. The prompts ask for precomputed or illustrative solutions and say so. A browser cannot solve 3D radiation hydrodynamics or a full N-body galaxy merger in real time.
- **What to check:** drag the time or phase slider backwards. If the scene pops, restarts or loses its structure, the model faked the state instead of computing it. For the supernova and kilonova, check that the readouts change with the slider.

### Project Hail Mary inspired (11 to 16)

- These are original scenes built from the ideas and places of the film: the Astrophage migration on the Sun, the Hail Mary centrifuge, the tunnel meeting and the xenonite model, the Blip A and its ammonia vents, the Petrova line, and the Taumoeba bloom on Adrian. No text or dialogue from the book or film is used, and the alien engineer is never named.
- **Can be honest:** centrifuge gravity as a = omega^2 r, an atmosphere boundary drawn as a real density gradient, ballistic ice and vapor in vacuum, a thermal view tied to the same particle data as the visible view.
- **Is fiction:** Astrophage and Taumoeba biology, the xenonite material, the ship designs, and the idea that a 25-micrometre thermal glow would be visible to the eye. The Taumoeba prompt says plainly that the ecology is speculative.
- **What to check:** set spin to zero in prompt 12 and confirm that loose objects stop falling. Move the gas boundary in prompt 13 and confirm that frost and droplets move with it.

### Honest physics simulations (20 to 25)

- **20, time dilation and redshift:** exact formulas for a hovering clock and a circular orbit, live proper-time strips and a pulse train that stretches. The pulse flight is slowed for viewing; ratios are exact.
- **21, aberration and Doppler:** exact per-star transforms, a blackbody colour shift and toggles that compare the true sky with a false one. Star sizes and distances are enlarged for framing only.
- **22, expansion and structure:** exact scale factor relations, 1 + z = 1 / a and Hubble's law. The structure growth runs in a particle-mesh solver on a modest grid and is stored as snapshots. Times before 380,000 years and after today are schematic and labelled.
- **23, lensing:** thin-lens deflection for the cluster and Schwarzschild null geodesics for the black hole mode. Real angles are tiny, so the view stretches them for the eye while the readout reports true arcseconds. The prompt states which approximation is active.
- **24, three-body:** a live integrator with an energy drift readout. The figure-eight orbit is real and unstable; the perturbation slider shows how small the breakup nudge can be. Softening hides very close encounters, which is normal for N-body toys and is disclosed.
- **25, nucleosynthesis:** the shell order, burning stages, Gamow factor, burning temperatures and the binding energy peak at 62Ni and 56Fe are real to order of magnitude. Shell thicknesses are schematic, because a red supergiant envelope spans hundreds of solar radii while the iron core is Earth-sized.
- **What to check:** change one slider and confirm that the numbers and the picture change together. If a readout stays fixed while the slider moves, the physics is decorative.

### Other ambitious space scenes (26 to 30)

- **Can be honest:** the O'Neill cylinder spin gravity, hard shadows and vacuum ballistic dust on the Moon, a comet's slow low-gravity fallback arcs, parallax of Earth against far stars in the last portrait, a saucer-shaped gravity-free sunshade.
- **Is plausible design, not engineering:** the 100 GW phased laser array, the sail material, the O'Neill cylinder structure, the lunar base layout and the probe hardware. Numbers in the prompts are realistic in order of magnitude, not certified.
- **What to check:** prompt 30 is the hardest to fake well. If the beam is a flat texture or Earth is a large glowing disc, the quiet idea is lost. Earth should stay one to two pixels until the close-up preset.

## Using the prompts

1. Open GPT-6.3 Astra and paste one prompt from README.md or prompts.json.
2. If the model writes its own import map, keep "three" and "three/addons/" on the same pinned version. The prompts ask for this, but models sometimes drift.
3. Open the page in a modern desktop browser. First check the opening frame, then drag every control and click every camera preset.
4. If the page is slow, use the quality selector. If the scene still stutters, ask for lighter LOD tiers without touching the signature system or material.
5. For physics prompts, compare the on-screen readouts with the formulas named in the prompt before judging the visuals.

## Limits of this collection

- No prompt has been rendered end to end by a model as part of writing this repository. The checks cover structure, counts, lengths, ASCII and dashes, not visual quality.
- FPS targets of 55 to 60 are the brief given to the model. Real frame rates depend on the generated code and on the machine.
- Project Hail Mary is used as inspiration only. The scenes are original and must not be read as a retelling of the book or film.
- Real data are quoted to the accuracy needed for a visualization. Where a number is an approximation (for example about 493 keV for the proton-proton Gamow energy, or about 60 arcseconds for the Einstein radius of a 10^15 solar mass cluster), the prompt says "about".
""".replace("{lo}", format(lo, ",")).replace("{hi}", format(hi, ","))

for name, text in (("README.md", README), ("prompts.json", PROMPTS_JSON), ("ANALYSIS.md", AN)):
    with open(os.path.join(ROOT, name), "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    print(name, len(text), "chars")
