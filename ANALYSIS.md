# Analysis

This file holds the longer notes for the Space 3D Prompt Collection. README.md carries the prompts, the "Why these prompts work" section and the short "Revision pass". This file explains the same ideas in more depth and is honest about what a Three.js scene built from these prompts can and cannot do.

## What the collection is

30 prompts for GPT-6.3 Astra (OpenAI). Each one asks for a single self-contained Three.js page about space: a visualization, a place from the film Project Hail Mary (used only as inspiration), a real physics simulation, or another ambitious space scene. Each prompt is long on purpose, between 5,760 and 6,995 characters, and is written to be pasted as-is.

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
