# Space 3D Prompt Collection

A presentation-order collection of 30 ready-to-paste prompts for GPT-6.3 Astra (OpenAI), all for space style 3D visualizations built with Three.js. Each entry includes the prompt title, a short description, and the full prompt text. Prompts are collapsed so the page stays browsable on GitHub; expand any title to copy the prompt.

Every prompt follows the same style recipe and the same technical contract: Three.js through an import map, "three" and "three/addons/" pinned to the same version, and everything procedural with no external assets. The collection holds 13 space visualizations, 6 scenes inspired by Project Hail Mary, 6 honest physics simulations and 5 other ambitious space scenes. Prompt lengths run from 5,760 to 6,995 characters.

## Sections

| Section | Prompts | Count |
|---|---:|---:|
| [Space Visualizations I](#space-visualizations-i) | 1-10 | 10 |
| [Project Hail Mary Inspired](#project-hail-mary-inspired) | 11-16 | 6 |
| [Space Visualizations II](#space-visualizations-ii) | 17-19 | 3 |
| [Honest Physics Simulations](#honest-physics-simulations) | 20-25 | 6 |
| [Other Ambitious Space Scenes](#other-ambitious-space-scenes) | 26-30 | 5 |

### Space Visualizations I

| # | Title |
|---:|---|
| 1 | [Supernova - The Moment a Star Tears Open](#prompt-01) |
| 2 | [Saturn's Rings - A Flythrough at Gravel Scale](#prompt-02) |
| 3 | [Solar Prominence - The Sun's Burning Loom](#prompt-03) |
| 4 | [Magnetar - The Strongest Magnet in the Universe](#prompt-04) |
| 5 | [Nebula Nursery - The Pillars That Give Birth](#prompt-05) |
| 6 | [Galaxy Collision - The Antennae Merger](#prompt-06) |
| 7 | [Asteroid Mining Claim - Inside the Rubble Pile](#prompt-07) |
| 8 | [Europa's Geysers - The Plumes of the South Pole](#prompt-08) |
| 9 | [Io - The Moon That Rains Fire](#prompt-09) |
| 10 | [Pulsar - The Lighthouse at the End of the Galaxy](#prompt-10) |

### Project Hail Mary Inspired

| # | Title |
|---:|---|
| 11 | [Astrophage Migration - The Dark Tide on the Sun](#prompt-11) |
| 12 | [The Hail Mary - Spin Gravity in the Centrifuge](#prompt-12) |
| 13 | [First Contact in the Tunnel - The Xenonite Model](#prompt-13) |
| 14 | [Blip A - The Ship That Breathes Ammonia](#prompt-14) |
| 15 | [The Petrova Line - A Trail of Infrared Light Between Stars](#prompt-15) |
| 16 | [Taumoeba Bloom on Adrian - The Ocean That Eats the Dark](#prompt-16) |

### Space Visualizations II

| # | Title |
|---:|---|
| 17 | [Titan - The Sea Under an Orange Haze](#prompt-17) |
| 18 | [Aurora from Low Orbit - The View from 400 Kilometers](#prompt-18) |
| 19 | [Kilonova - The Forge of Gold](#prompt-19) |

### Honest Physics Simulations

| # | Title |
|---:|---|
| 20 | [Time Dilation and Gravitational Redshift - The Clock at the Bottom of the Well](#prompt-20) |
| 21 | [Special Relativity - Flying Through the Stars at 0.99c](#prompt-21) |
| 22 | [Cosmic Expansion and Structure Formation - The Grid That Stretches and the Web That Forms](#prompt-22) |
| 23 | [Gravitational Lensing - Light Bends Around Mass](#prompt-23) |
| 24 | [Three-Body Problem - The Figure-Eight Dance and Its Breaking](#prompt-24) |
| 25 | [Stellar Nucleosynthesis - The Periodic Table Inside a Star](#prompt-25) |

### Other Ambitious Space Scenes

| # | Title |
|---:|---|
| 26 | [Lightsail Probe - A Grain of Glass Pushed to the Stars](#prompt-26) |
| 27 | [O'Neill Cylinder - The Valley That Curves Up](#prompt-27) |
| 28 | [Shackleton Crater - First Sunrise at the Lunar South Pole](#prompt-28) |
| 29 | [The Comet That Breathes - Flyby of a Dirty Ice Mountain](#prompt-29) |
| 30 | [Voyager's Last Portrait - The Pale Blue Dot](#prompt-30) |

## Prompts

## Space Visualizations I

<a id="prompt-01"></a>

<details>
<summary><strong>01. Supernova - The Moment a Star Tears Open</strong></summary>

A core-collapse supernova at shock breakout, with a turbulent ejecta shell, a visible light curve and a newborn neutron star.

```text
Create a maximum-ambition Three.js supernova: the core collapse of a blue supergiant in a dwarf galaxy, watched from a ringside seat a few light hours away. The first frame is the instant the shock breaks out: a blue-white flash the size of a solar system, a boiling bubble of fire, and the first filaments of the ejecta shell racing into the dark. This must not be a video-game sprite, a particle firework, an orange ball with lens flare, a low-poly sphere swelling in place, or a still image with camera shake. It is the death of a massive star, built from the inside out.

The goal is a billion tonnes of star in flight made visible: 400,000 instanced ejecta knots, 60,000 shader filaments, a newborn neutron star at the centre and a growing shell of oxygen, carbon and iron glow. Use instancing for knots, a merged shell with shader-driven mixing, nested LOD shells and GPU particles. Protect the ejecta shell above everything: it is the signature system, and its turbulent plasma is the signature material.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE SHOCK IN ONE FRAME
- Open on the star at breakout, left of centre: a hard blue-white flash with a jagged boiling edge, the inner shell expanding as a thin luminous membrane, and the first tendrils punching through it.
- The dying star fills the middle third: churning convection cells, a dark collapsing core shadow behind it, and a faint purple glow on the far side where the neutrino wind blows.
- The edges are black space with 6,000 stars and the red haze of the dwarf galaxy, so the flash is the brightest thing in the frame.
- Light comes from the flash itself. No menu, title, loading bar or slow reveal. The explosion is already in progress.

#### THE EJECTA SHELL - THE SIGNATURE SYSTEM
- Build three layers: a thin forward shock membrane, a thicker reverse shock zone, and an inner cavity of hot plasma around the neutron star.
- Drive mixing with a shader pattern: Rayleigh-Taylor fingers of nickel rising through lighter oxygen, iron clumps sinking, carbon streaks stretched along the radial flow, so the shell reads as chemistry in motion, not a color ramp.
- Instanced knots follow homologous expansion: each knot's radius grows in proportion to its starting radius, so the pattern stretches outward like a real explosion and never loses its structure.
- The neutron star sits at the exact centre as a flickering blue-white pin with a thin neutrino glow. A faint light echo expands through nearby dust, lagging the main shell.

#### THE TURBULENT PLASMA - THE SIGNATURE MATERIAL
- Four composition colors belong to the physics: oxygen teal, carbon amber, iron white-hot grain, nickel pale green mist. Every knot carries a dominant element and a temperature.
- The shock membrane is thin, glassy and violet at its front edge, beaded with bright knots. Cold dust clumps sit outside the shell, lit only where the flash reaches them.
- Nothing glows evenly: brightness comes from knots, filaments and shock fronts, with real dark gaps between them.

#### MOTION IN MANY SYSTEMS
- Shell expansion: fast at first, easing into a steady coast, with the knot pattern stretching at the same rate.
- Mixing fingers: Rayleigh-Taylor plumes rise and curl on a 2 to 4 second cycle, faster on the near face.
- Neutrino flicker: a quick double pulse on the neutron star every few seconds, lifting the inner cavity brightness.
- Outer spray: GPU particles leave the shock at 12,000 km/s, thin out and fade over 4 seconds.
- Light echo: a broad ring of dust brightness creeps outward on a slow 40 second cycle, touching one cloud at a time.

#### LIVING DETAIL AND SCALE
- Scale lives in the scene: a small blue planet sits at 1 AU, and the shell visibly swallows its orbit on the way out.
- A research probe near the camera tumbles once as the shock passes and its lights go out.
- A small blue companion 300 AU away sheds a comet-like tail dragged toward the blast, lengthening and dimming as the star is stripped.

#### CONTROLS AND CAMERAS
- Time since bounce: a slider from minus 0.25 seconds to 30 minutes of story time, with room for collapse, breakout and the coast.
- Mixing: a slider from smooth to heavily fingered, changing knot clustering and filament contrast.
- View: visible light, composition palette, or X-ray schematic, each with a one-line honest color note.
- Camera presets: ringside wide, shock front ride, neutron star close-up, companion tail, galaxy overview. Orbit, pan and zoom; reset returns to the exact breakout frame.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- The progenitor is 18 solar masses with a 1.4 solar mass iron core that collapses from 6,000 km to about 20 km in under a second. The bounce sends a neutrino burst carrying about 99 percent of the 3 x 10^53 erg released, shown as a pulse before visible breakout.
- Ejecta leaves at 10,000 to 15,000 km/s, the explosion energy is about 10^51 erg, and the nickel-56 mass is 0.07 solar masses. With a 6.1 day half-life, the light curve readout brightens for about two weeks, then fades as cobalt-56 takes over.
- Radius proportional to time, at constant velocity, is exact for free expansion and drives every knot. The first 0.25 seconds are compressed into the early slider, and late times compress hours; the readout states both.
- Mixing is illustrative: fingers and element maps follow 1D stellar models, and the scene says so; a full 3D neutrino-driven simulation is not solved here. Temperature in kelvin comes from a blackbody curve, and live readouts show time, shock radius in km, expansion velocity in km/s and peak temperature in K.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Three LOD tiers: full knots and filaments near the camera, a coarser knot set plus shader shell at mid range, one translucent shell far away.
- Knots, spray and tail particles are instanced or GPU-driven; the shell is one merged geometry with the mixing pattern in the fragment shader.
- devicePixelRatio clamped to 2. The quality selector cuts knot count, spray count and filament octaves before it ever touches shell color separation, the neutron star pulse or the light echo.
- Target a modern laptop at 55 FPS or better, with no allocation during playback. Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: the most beautiful catastrophe in the universe, close enough to feel and honest enough to learn from.
```

</details>

<a id="prompt-02"></a>

<details>
<summary><strong>02. Saturn's Rings - A Flythrough at Gravel Scale</strong></summary>

A low skim over Saturn's B ring, where 150,000 ice boulders and a shader ring sheet carry the scale to the horizon.

```text
Create a maximum-ambition Three.js flythrough of Saturn's rings at gravel scale: a camera skimming 30 meters above a river of ice, a quarter of a million ice chunks streaming past, Saturn's banded cloud tops filling the sky below, and the rings stretching to a razor edge on the horizon. The first frame must feel like standing on the deck of a ship on a sea of rubble, with one immense gold planet hanging overhead. This must not be a flat textured disc, a static ring poster, a low-poly donut, a dark backdrop with confetti, or a game with no scale. It is the rings as a place.

The goal is a billion moving pieces made visible: 150,000 instanced ice boulders around the camera, a shader-driven ring sheet that implies billions more to the horizon, and the clear structure of the A, B and C rings with the Cassini Division and the Encke Gap. Use instancing for boulders, one huge radial shader plane for the sheet, merged geometry for the shepherd moons and a GPU particle layer for dust. Protect the ring particle field above everything: it is the signature system, and clear, frosted water ice is the signature material.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE SEA OF ICE
- Open low over the B ring, moving with the local flow: frost-white and grey boulders in the foreground, a narrow lane of open space to the right, and the ridged edge of the Cassini Division cutting across the middle distance like a coastline.
- Saturn fills the upper half: pale butterscotch bands, a storm oval the size of Earth, and the rings' shadow laid across the clouds as a dark arc.
- The far ring plane rises to a bright knife-edge on the horizon, with the Encke Gap visible as a clean dark groove.
- Light comes from the Sun low on the left: boulders carry long shadows, and the ring sheet glows with forward-scattered brightness toward the Sun. No menu, title or loading screen. The camera is already gliding above the ice.

#### THE RING PARTICLE FIELD - THE SIGNATURE SYSTEM
- The ring is not uniform: density waves ripple through the B ring as concentric ridges, the Cassini Division is mostly empty with faint dust lanes, and the A ring carries two narrow gaps kept open by embedded moonlets.
- Partition the ring into radial bands with real relative brightness: the C ring thin and smoky, the B ring dense and bright, the A ring medium with crisp edges.
- Instanced boulders fill a bubble around the camera, 2.5 km across, with sizes from pebbles to house-sized blocks in a power-law mix, so most pieces are small and a few are huge.
- The shader sheet carries Keplerian speed differences: inner particles orbit faster than outer ones, so the sheen shears visibly without any particle popping. Blend the bubble into the sheet with a distance fade and shared brightness curve.
- Saturn's shadow cuts a hard-edged region across the ring plane where the ice turns dark blue and boulders lose their sunward faces.

#### FRESH WATER ICE - THE SIGNATURE MATERIAL
- Ice is bright and varied: fresh frost white, pale grey, faint tan from tholin dust, and crystal glints when a face catches the Sun.
- Generate 14 base shapes with fractured facets, rounded lumps, elongated shards and porous clumps, then vary scale, rotation and frost coverage per instance.
- Saturn is painted with soft procedural bands, turbulent edges, white ammonia clouds and a darker north polar hexagon. The sky is black with 8,000 stars and a small bright Sun disc with subtle glare, never a lens-flare ball.

#### MOTION IN MANY SYSTEMS
- Local boulder flow: the camera moves with the rings, so nearby ice appears almost still while boulders 200 meters out slide past at walking pace.
- Ring sheet shear: the inner ring sheen laps the outer ring on a slow 90 second visible cycle, driven by the real orbital period difference.
- Density waves: concentric ridges compress and relax over 6 seconds, and a small propeller gap from an embedded moonlet drifts with the flow.
- Shepherd moons: Prometheus and Pandora orbit just outside the frame, raising streamers and scalloped waves in the A ring edge about every 20 seconds.
- Saturn turns one full rotation every 10.7 hours of story time mapped to roughly 6 minutes of viewing.
- Sun glints: random boulders flare as their facets align, about 40 sparkles per second.

#### LIVING DETAIL AND SCALE
- A tiny probe with a 3 meter dish crosses the lane ahead once, tumbling end over end, dwarfed by blocks the size of buses.
- A bright boulder with a blue ice core sits 60 meters ahead in the opening view as a landmark; the camera passes it, and reset finds it again.
- Saturn's storm oval drifts a few degrees across the bands during a long visit, a slow living mark that makes the planet feel alive beside the rushing ice.

#### CONTROLS AND CAMERAS
- Fly speed: from a hover to a fast skim, with inertia and gentle lift over the largest blocks.
- Sun angle: one dial from forward scatter to backlight, rebuilding ring brightness and shadows live.
- Detail: a slider that sets the near boulder bubble size and far sheet resolution together.
- Camera presets: sea of ice, Cassini cliff, Encke Gap run, shepherd moon chase, ring plane edge-on, Saturn rise. Orbit, pan and zoom around the flow, plus pause; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Instanced boulders use four LOD meshes matched to the 14 base shapes, with per-instance scale, rotation and tint in buffers and no per-frame allocation.
- The ring sheet is one large radial mesh with the density profile generated once at startup, plus analytic shadows from Saturn.
- devicePixelRatio clamped to 2. The quality selector cuts boulder count inside the bubble and sparkle rate before it ever cuts the radial density structure, ice brightness or Saturn's shadow.
- Target a modern laptop at 55 FPS or better in a full-screen window. Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: the quietest place in the solar system, roaring past at 20 kilometers a second.
```

</details>

<a id="prompt-03"></a>

<details>
<summary><strong>03. Solar Prominence - The Sun's Burning Loom</strong></summary>

A 400,000 km solar prominence as a live magnetic flux rope, with plasma threads, coronal rain and an Earth-size marker.

```text
Create a maximum-ambition Three.js study of a solar prominence: a 400,000 kilometer arch of plasma held above the Sun's limb by magnetism, with a camera that drifts from a quiet coronal loop up to the chromosphere and watches the whole structure sway like a burning rope. The first frame is the full arch against black space: a glowing red-orange flux rope rooted in two sunspot footpoints, fine threads raining down its legs, and the boiling, moss-green surface of the Sun curving away beneath it. This must not be a static fire texture, a lava lamp blob, a simple torus with orange emission, a flat backdrop, or a particle fountain. It is plasma obeying a magnetic field.

The goal is the visual impression of a billion threads of light: 90,000 GPU plasma particles streaming along a live magnetic field, 1,200 shader filaments twisted into the rope, and a photosphere of 30,000 granulation cells. Use GPU particles for the threads, merged ribbon geometry for the flux rope with a shader-driven twist, one full-disk shader for the solar surface and nested LOD for the corona. Protect the flux rope and its magnetic thread motion above everything: the rope is the signature system, and emission-line plasma is the signature material.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE ARCH AT THE EDGE OF THE SUN
- Open three-quarters along the solar limb, the prominence arching from the lower left sunspot across the middle of the frame to the lower right footpoint, with black space behind it.
- The Sun's surface fills the bottom third: granulation cells the size of Texas, bright magnetic moss around both footpoints, and spicules lining the limb like glowing grass.
- The rope is thickest at its crown, where twisted threads separate into braided strands, and thinnest at the two footpoints where it plunges into the surface.
- The light comes from the Sun itself: the near limb is bright white-gold, the arch is backlit along its lower edge and glows from within, and faint coronal fans radiate outward in soft teal. No menu, title or reveal. The arch is already swaying.

#### THE FLUX ROPE - THE SIGNATURE SYSTEM
- The arch is a real magnetic loop: two footpoints fixed in the photosphere, a spine that sags under the rope's weight, and a twist that makes strands spiral around the spine from end to end.
- 1,200 shader filaments run along the spine, each with its own twist, brightness and thickness, so the rope has visible internal braiding instead of one smooth tube.
- Around the spine, threads stream from one footpoint up the loop, slow near the crown, cool, and fall back down the legs as coronal rain.
- A cooler rain phase draws dark red droplets and short streaks that break from the crown and accelerate along curved field lines.
- Footpoints pulse with bright ribbons when new flux wells up, and a small arcade of five tight nested loops flickers above the right sunspot every 15 seconds, never dominating the main arch.

#### EMISSION-LINE PLASMA - THE SIGNATURE MATERIAL
- Color is line emission, not fire: hydrogen-alpha red-orange for cool threads, yellow-white for the hottest footpoints, green for hot coronal moss, with a real note in the view toggle.
- Plasma is translucent and additive in thin outer threads, dense and nearly opaque in the core of the rope.
- The solar surface has three layers: dark intergranular lanes, bright granule centres, and small bright points where magnetic field pokes through. Sunspots show umbra, penumbra and a radiating filament pattern.
- The corona is not empty black: faint radial streamers, a soft extended glow and a few distant prominences on the far limb.

#### MOTION IN MANY SYSTEMS
- Thread flow: plasma runs up one leg and down the other on a 25 second loop, slower near the crown and quick at the footpoints.
- Rope sway: the whole arch oscillates like a plucked string after each footpoint brightening, period about 9 seconds, amplitude decaying.
- Twist: braided strands rotate around the spine once every 40 seconds, tightening slightly before relaxing.
- Coronal rain: droplets form at the crown every 2 seconds, fall, stretch, evaporate and leave a fading streak.
- Granulation: cells appear, brighten, split and fade on a 6 second cycle. Spicules shoot up and fall back every 1.5 seconds in a travelling wave along the limb.

#### LIVING DETAIL AND SCALE
- An Earth-size blue dot sits beside the right footpoint with a soft label-free marker, so the viewer sees the arch could wrap Earth 30 times.
- A sun-watching spacecraft drifts at the left edge, its panels catching the glare, its shadow long.
- The left footpoint has a small story: a bright jet erupts every ten seconds, blows local moss outward, then settles.

#### CONTROLS AND CAMERAS
- Time rate: from calm half speed to a brisk 4x, with sway and rain kept in proportion.
- Magnetic twist: a slider that tightens the braid until the rope kinks slightly and the arcade brightens, without breaking the arch.
- View: visible hydrogen-alpha, a three-line emission view, or simple glowing field lines.
- Camera presets: limb vista, inside the crown, footpoint close-up, rain chase, full-disk context, Earth-size comparison. Orbit, pan and zoom; reset returns to the exact opening arch.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- The photosphere is one shader on a sphere; granulation, sunspots and moss are computed in the fragment shader with no vertex work.
- Filaments are merged into a few ribbon meshes; the 90,000 threads are GPU particles that die and respawn without CPU loops.
- devicePixelRatio clamped to 2. The quality selector cuts thread count, filament count and streamer layers before it ever cuts rope braiding, coronal rain or emission colors.
- Target a modern laptop at 55 FPS or better. Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a rope of fire a hundred Earths long, quiet and alive above the noise of the Sun.
```

</details>

<a id="prompt-04"></a>

<details>
<summary><strong>04. Magnetar - The Strongest Magnet in the Universe</strong></summary>

A magnetar portrait with a dipole magnetosphere, a starquake crack and a light cylinder drawn at its computed radius.

```text
Create a maximum-ambition Three.js portrait of a magnetar: a city-sized neutron star with the strongest magnetic field in the universe, seen close enough to watch its field lines shiver and its crust crack. The first frame shows the star left of centre, a 20 kilometer sphere of cracked violet-white crust, wrapped in a magnetosphere of glowing field lines arching out for thousands of kilometers, a twisted plasma torus at the equator and two hard particle jets drilling out of the poles. This must not be a fuzzy glowing orb, a bar magnet with a few arcs, a planet with aurora, a static diagram or a lightning ball. It is a magnetic field made visible at the edge of physics.

The goal is a million kilometers of magnetized space made countable: 260 field ribbons with 48 glowing plasma beads each, a crust of 900 instanced plates, a 40,000-particle plasma torus, and a starquake flash that lights the whole magnetosphere for a second. Use shader-driven curve ribbons for the field, GPU particles for plasma, instancing for crust plates and LOD for the outer magnetosphere. Protect the field structure above everything: the magnetosphere is the signature system, and the cracked glowing crust is the signature material.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE STAR AND ITS CAGE OF LIGHT
- Open on the magnetar at three-quarter view, the crust crisp in the centre-left, dipole field lines rising out of the frame edges and bending back to the south pole like the ribs of a cage.
- The equatorial torus threads around the star in a tilted ring of hot plasma, partly hiding the crust. Two thin pale blue jets shoot out of the top and bottom of the frame, fading into soft cones near the edges.
- Light comes from the crust and the field: violet-white seam glow on the star, cyan and electric blue on the ribbons, a dim warm halo far out. The polar caps glow white-blue with small sparks. No menu, title or reveal. The star is already pulsing and the field is already trembling.

#### THE MAGNETOSPHERE - THE SIGNATURE SYSTEM
- Build the field as a real dipole with a twisted inner region: closed loops near the star, open lines funneling into both polar caps, and an equatorial current sheet where opposite field directions meet.
- 260 ribbon curves carry plasma beads that travel along the field, bunch near the poles and dim at each loop's apex. Ribbons twitch on a 2 second cycle, and a starquake sends a kink wave along every ribbon at once.
- A closed boundary ring marks the light cylinder, the radius where the field would co-rotate at light speed; outside it the lines open up, which is the honest geometry of a spinning magnet.
- The twisted torus sits at the equator as 40,000 GPU particles spiraling on toroidal paths, brighter where the field is most wound.

#### THE CRACKED CRUST - THE SIGNATURE MATERIAL
- The surface is solid neutron crust: 900 instanced plates fitted like rough hexagonal tiles, each slightly tilted, with glowing seams between them. Plate color runs from white-hot near the polar caps to deep violet-grey at the equator.
- A branching starquake crack snakes across the upper hemisphere, its glow pulsing up and down as the crack heals and reopens.
- Relief is exaggerated: ridges a few centimeters tall on a 20 kilometer sphere are drawn a hundred meters high so they read at distance, and the scene states the factor. Every silhouette edge shows plate steps and seam notches.

#### MOTION IN MANY SYSTEMS
- Spin: the star and closed field rotate once every 4 seconds of story time, while open field outside the light cylinder stays behind, so the twist visibly winds up.
- Plasma beads: each bead runs its field line in about 3 seconds, slow near the apex and fast near the poles.
- Starquake cycle: a crack flash every 12 seconds, then a 1 second kink wave and a slow 8 second afterglow.
- Torus: the particle ring circulates every 6 seconds, brighter knots orbiting slightly faster than the bulk.
- Jets: pulses of particles leave each pole every 1.5 seconds, a slow lighthouse of matter.

#### LIVING DETAIL AND SCALE
- A thin scale ring at 6,370 km radius, Earth's radius, shows the magnetar is smaller than a city.
- A research satellite at the frame edge records the flash: its panels glint during the starquake, then its lights blink.
- One plate lifts slightly at the crack, settles, and releases a plasma puff that joins a field line.

#### CONTROLS AND CAMERAS
- Spin and field: spin period 0.5 to 10 seconds and field 10^14 to 10^15 gauss, with the light cylinder radius readout updating live and field color, torus brightness and twist rate reacting.
- Starquake: a button to fire a quake on demand, plus an auto cycle toggle.
- Camera presets: magnetosphere hero, crust close-up, polar jet, light cylinder edge, torus flythrough. Orbit, pan and zoom; reset returns to the exact opening view.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Magnetic field: 10^14 to 10^15 gauss, a million billion times stronger than Earth's. Lines are drawn as a dipole, the correct shape outside the twisted inner zone.
- Spin: 2 to 6 seconds per rotation, the real range for most magnetars. The light cylinder radius is c times period divided by 2 pi, about 95,000 to 290,000 km, and the ring sits at that computed radius.
- The star is 20 km across with about 1.4 solar masses, so surface gravity is near 10^11 g. Crust relief is exaggerated 100 to 1,000 times, stated in the readout.
- The starquake follows the magnetar model: a crust crack releases magnetic stress and brightens the surface. The flash lasts 1 to 2 seconds of story time, the real range for a giant flare tail.
- Jets follow the magnetic axis unless the tilt control shows it off-axis. Crust color comes from a blackbody curve and field color from a schematic plasma palette.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Field ribbons are one merged geometry rebuilt only when twist changes; plasma beads are one GPU system that reads the ribbons as a texture.
- Crust plates are instanced and never rebuilt; seams and glow are shader work on one sphere.
- devicePixelRatio clamped to 2. The quality selector cuts plasma beads, torus particles and outer field lines before it ever cuts dipole geometry, the light cylinder ring or the kink wave.
- Target a modern laptop at 55 FPS or better. Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: the most violent magnetic object in the galaxy, close enough to watch its crust crack in silence.
```

</details>

<a id="prompt-05"></a>

<details>
<summary><strong>05. Nebula Nursery - The Pillars That Give Birth</strong></summary>

A star-forming pillar complex with ionized rims, Herbig-Haro jets and a twin protostar for scale.

```text
Create a maximum-ambition Three.js nebula nursery: a star-forming pillar complex 1,500 light years across, where three mountains of cold dust are being carved and lit by the newborn stars inside them. The first frame is a tall pillar on the right, its rim glowing gold and rose where starlight boils the dust away, its dark interior threaded with silhouettes, while a second and third pillar recede to the left and a young massive star burns off-frame top left. This must not be a smooth painted gas cloud, a flat sprite nebula, a static space photo, a particle fog, or a set of glowing blobs. It is a carved sculpture of dust and gas with a working stellar nursery inside.

The goal is a billion tonnes of dust shaped by light made visible: 70,000 GPU dust motes, 14 Herbig-Haro protostellar jets, 60 protoplanetary discs, 200 evaporating globules and a shock front that visibly eats into the pillar edges. Use raymarched or layered shells for the pillars, GPU particles for dust and jets, instancing for discs and globules and LOD for the far wall. Protect the pillar edges and their glowing ionized rims above everything: the pillars are the signature system, and rim-lit dust is the signature material.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE GREAT PILLAR AT FIRST LIGHT
- Open 40 degrees off the main pillar's flank, so it rises through the middle-right of the frame, its crown cut flat and its base lost in dark dust haze.
- The left side holds the second and third pillars, smaller with distance, and the dark lane between them leads the eye toward a blister of bright ionized gas behind.
- The top edge is anchored by the glare of the massive off-frame star, with rays touching the pillar crowns and a bright rim of evaporating gas along their sunward edges.
- Fine gold, rose and pale green emission outlines the rims; interiors stay deep brown-black with dusty highlights on protruding ridges. No menu, title or reveal. The pillars are already there, the rims already glowing, the dust already drifting.

#### THE CARVED PILLARS - THE SIGNATURE SYSTEM
- Build each pillar from a density field shaped like a real molecular cloud core: a broad base, a narrower neck, a flattened crown and several small fingers and knobs on the sunward faces.
- Light the pillars with one ionizing source: sunward surfaces glow in hydrogen-alpha red, oxygen green and faint sulfur gold, while shadowed faces stay cold dark dust.
- Erode the rims live: an ionization front shader advances a few scene meters per second into the pillar, brightening the evaporating skin and leaving small dark globules standing on stalks.
- Place 200 evaporating gaseous globules, each a dense dark knot with a glowing tail pointing away from the ionizing star, on the pillar faces.
- The interior is not empty: use parallax layers of dust and the drifting motes so the pillars read as deep and backlit. A distant fourth pillar and a faint nebula wall close the scene at the left edge.

#### RIM-LIT DUST - THE SIGNATURE MATERIAL
- Dust is deep umber and charcoal in shadow, warm brown at half light, and gold to rose at the rim, with one hard bright line where ionized gas meets neutral dust.
- The hero pillar is never smooth: ridges, folds, knobbly protrusions and dark lanes give it a carved surface at every distance.
- Protoplanetary discs are crisp orange-red rings with dark gaps and a bright protostar, each disc tilted differently. Stars range from blue-white to orange, with soft diffraction spikes only in close views.

#### MOTION IN MANY SYSTEMS
- Ionization front: rims advance and brighten on a slow 30 second cycle, the gold boundary line swimming over ridges.
- Dust motes: 70,000 GPU particles drift toward the ionizing star, curve around the crown and thin out, each on a 20 second path.
- Herbig-Haro jets: 14 protostars fire jets in opposite directions, each pulsing every 3 to 5 seconds, knots travelling outward and fading.
- Twin protostar story: a close pair near the hero pillar crown takes turns brightening and lighting each other's jet on a 7 second alternation.
- Disc rotation: the 60 discs turn once every 10 to 20 seconds, faster in the inner rings.

#### LIVING DETAIL AND SCALE
- A protoplanetary disc near the hero pillar base shows a planet carving a gap, with a bright knot trailing the planet once every 6 seconds.
- The twin protostars at the crown are the smallest story: one jet interrupts the other, the pair's glow pulses together, then separates again.
- A filament of gas bridges two pillars near the base, sagging under gravity and dripping small knots that fall and fade.

#### CONTROLS AND CAMERAS
- Ionizing intensity: a slider from a calm nursery to a fierce front, changing rim brightness, erosion speed and jet brightness together.
- Dust density: a slider that thickens or thins the interior haze without hiding the pillar silhouettes.
- Time rate: from slow to 3x, with all rhythms kept in proportion.
- Camera presets: hero pillar wide, rim close-up, neck dive, jet chase, disc orbit, wide nebula overview. Orbit, pan and zoom; reset returns to the exact opening framing of the hero pillar.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Pillars use three LOD tiers: a raymarched density volume near the camera, layered volumetric slices at mid range, and a merged shell with shader rims at distance.
- Dust motes, jets and globule tails are GPU particles; protoplanetary discs are instanced with per-instance tilt and rotation.
- devicePixelRatio clamped to 2. The quality selector cuts raymarch steps, motes and discs before it ever cuts the pillar silhouettes, the rim palette or the twin jet story.
- Target a modern laptop at 55 FPS or better. Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a nursery where you can watch starlight carve a mountain, one glowing edge at a time.
```

</details>

<a id="prompt-06"></a>

<details>
<summary><strong>06. Galaxy Collision - The Antennae Merger</strong></summary>

Two spiral galaxies in mid-merger, with tidal tails, a bridge and starburst knots grown from a restricted three-body run.

```text
Create a maximum-ambition Three.js collision of two spiral galaxies at the height of their merger: the Antennae, two ruined whirlpools of stars with immense tidal tails flung out like insect feelers, a bridge of debris between the nuclei, and pink starburst knots igniting where the gas meets. This must not be two spiral sprites drifting past, a screensaver of dots, a particle demo on black, or a photograph on a plane. It is a billion stars' worth of structure, alive in three dimensions.

The goal is the visible impression of a billion stars carried by about 220,000: instanced stars across both discs and tails, each with its own age, colour and orbit, over shader star fields that imply the rest. Build the merger from a restricted three-body precomputation: release every star into the combined gravity of both nuclei, integrate for a few hundred million years, and let the tails and bridge fall out of the physics. The signature system is the tidal architecture; the signature material is granulated starlight: cool blue-white arms, amber bulges, hot pink-red knots. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - TWO GALAXIES IN ONE BREATH
- Open on the full merger from just above the orbital plane: two bright nuclei left and right of centre, each wrapped in a torn halo of stars, a glowing bridge of debris between them.
- The northern tail curls out through the top of the frame; the southern tail sweeps down and left, thick with young blue clusters. Neither tail ends inside the frame.
- Edge to edge behind them: a deep field of faint galaxies in warm and cool tones, and a sparse veil of foreground stars.
- Light comes only from the nuclei and the starburst knots; dust lanes read as dark absorption. No menus, loading screen or reveal.

#### THE TIDAL ARCHITECTURE - GRAVITY DRAWS THE PICTURE
- Each galaxy starts as a disc of 110,000 stars: a warm bulge, blue-white spiral arms, and a young population that burns bright and dies fast.
- The discs pass on a near-radial encounter; tidal forces pull out both tails, the bridge and faint shells. Scrubbing backwards unwinds them cleanly.
- About 3,000 starburst knots glow where the gas discs overlap, each pulsing and fading from pink to red.
- A dust layer of 2,000 dark filaments sits in front of the stars, torn by the same gravity, silhouetted against the bulge.
- The nuclei orbit each other while their separation shrinks with every step of the timeline.

#### THE STARLIGHT MATERIAL - AGED, GRANULAR, ALIVE
- Stars are points with temperature-derived colour: blue-white for young hot stars, yellow for the bulge, orange-red giants as beads. No uniform white dots.
- The bulge is a dense warm core with a soft bloom that spills into the inner arms.
- Starburst knots glow from inside, rimmed by darker dust, and light the debris around them.
- The deep field is a procedural spread of tiny galaxies with no visible repetition; the palette stays luminous, never murky.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- The discs pass at about 500 km/s with nuclei tens of thousands of light years apart. The real collision takes about 400 million years to reach starburst peak, compressed into a scrub-able timeline.
- Star paths come from a restricted three-body plus dark-matter halo potential. A live N-body run of 220,000 stars is out of reach in a browser, so paths are precomputed and played back by time.
- Colours follow stellar temperature; pink knots are hydrogen glow around young massive stars. Real tails reach a few hundred thousand light years; only distance is compressed.
- Readouts show merger time in millions of years and nucleus separation in thousands of light years, live with the timeline.

#### MOTION IN MANY SYSTEMS
- Stars stream along their orbits, fast near the nuclei and slow in the tails, so the tails extend over 40 seconds per pass.
- The nuclei orbit every 25 seconds and drift inward across the timeline.
- Starburst knots pulse every 3 to 9 seconds in travelling waves of compression.
- Dust filaments shear and ripple over about 30 seconds.
- Supernovae flash white-hot inside the knots, a few per second; foreground stars twinkle with individual phase offsets.

#### LIVING DETAIL AND SCALE
- Cluster life cycles show along the bridge: blue young beads near the nuclei, pale older groups farther out.
- A few tidal dwarf galaxies, small bright clumps with their own orbits, break away near the tail tips.

#### CONTROLS AND CAMERAS
- Compact controls only: encounter progress, starburst intensity, dust density, deep-field depth and photo mode.
- Camera presets: hero three-quarter merger, face-on top view, nucleus orbit, bridge fly-through, tail-tip chase and wide deep-field pullback.
- Orbit, pan and zoom work immediately with soft inertia; reset returns to the exact opening view.
- Dragging time backwards rewinds the tails perfectly; the timeline is reversible, not a one-way movie.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- All 220,000 stars render as instanced billboards with per-instance colour, size and brightness; orbital history sits in a texture driven by one time uniform.
- LOD tiers: far merges inner arms into a shader disc, mid shows all stars, near adds cluster sprites and knot bloom. Dust uses merged shader sheets, not volume passes.
- devicePixelRatio clamped to 2. The quality selector cuts deep-field count, dust filaments and bloom samples before it ever cuts disc stars or tidal shape.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: two galaxies ruining each other beautifully, and you can rewind the wreck.
```

</details>

<a id="prompt-07"></a>

<details>
<summary><strong>07. Asteroid Mining Claim - Inside the Rubble Pile</strong></summary>

A laser-cut rubble-pile asteroid with a refinery craft, a dust plume in vacuum and one miner for scale.

```text
Create a maximum-ambition Three.js industrial spectacle inside a rubble-pile asteroid: a lumpy mountain of gravel and boulders tumbling in vacuum, strip-mined by laser cutters, while a refinery craft holds it on a taut tether, a dust plume sprays silently into the dark, and a single miner in an exosuit stands on a spinning slope. This must not be a low-poly potato with a drill cone, a cartoon rock sprouting crystals, a rover on flat ground, or a dark scene of floating dots. It is a working claim in deep space, physical and specific.

The goal is countable: about 2,500 instanced boulders from fist-sized to house-sized, assembled into one 400 metre body held only by its own weak gravity and slow spin, with 300 loose fragments drifting near the active cut. The signature system is the rubble pile and its cut: boulders part cleanly where laser beams slice them, opening layered interior. The signature material is the ore: bright nickel-iron grains, charcoal regolith, and veins of ice flashing blue in the cutter light. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - A MOUNTAIN OF GRAVEL IN HARD SUNLIGHT
- Open wide with the asteroid filling the right two thirds of frame: an irregular pile of grey-brown boulders with one large flat cut face, fresh and bright silver where the laser opened it.
- Two spider-legged mining robots work the cut face, one firing a thin blue-white beam, sparks spraying off the incision; a hopper crawls above, and a dust plume fans into vacuum in a hard straight cone.
- Left of frame, the refinery craft floats with solar wings and radiators, linked by a taut tether; a cut boulder drifts between them toward the intake.
- A miner in a white exosuit stands anchored on the upper slope, small enough to give the asteroid its true size. Low sun from the left, hard shadows, no haze. No menus or loading screen.

#### THE RUBBLE PILE - A BODY HELD BY BARELY ANYTHING
- Boulders come from a seeded fractal size distribution: large blocks define the silhouette, medium rocks fill slopes, small stones carpet the gaps so no bare sphere shows.
- Each boulder is a deformed low-poly hull with fracture facets, crisp shadows up close, a clean lump at distance.
- The cut face is a clean planar slice with kerf lines and a heat-stained margin, exposing bright fractured metal with darker silicate bands, so the ore reads as a cross-section.
- A harpoon anchor holds the tether deep in a stable block; a thinner line runs from the miner's belt to a piton and sags with every change in spin.
- Loose debris: 300 fragments tumble near the claim, a few slowly escaping along the spin axis.

#### THE ORE MATERIAL - GRIT, METAL AND ICE
- Regolith is matte charcoal with fine grain, brighter where freshly disturbed and darker on ancient weathered slopes.
- Cut metal is cool silver-gold with faceted glints that slide as the asteroid turns; a heat gradient warms the edge nearest the beam.
- Ice veins run as thin pale-blue seams, brighter and slightly translucent where cutter light hits them directly.
- Equipment is worn and specific: scorched nozzle housings, scuffed hopper paint, frost on the refinery radiators, dust in the seams of the miner's boots.

#### MOTION IN MANY SYSTEMS
- The asteroid turns once every 60 seconds, carrying every anchored object and the light on its slopes with it.
- The laser cuts in passes every 6 seconds: brightness flares, sparks shoot off on straight vacuum arcs, and the kerf advances.
- The dust plume pulses with each cut, grain clusters rising and falling slowly, every grain glinting.
- The tether twangs every 9 seconds and the refinery answers with a small thruster puff.
- The hopper walks its 40 second route, pauses, and turns back; the miner checks a panel, taps a sample hammer, shifts the anchor line.

#### LIVING DETAIL AND SCALE
- The miner carries a sample bag that visibly fills, and every cut boulder drifting past is bigger than the whole suit.
- A beacon post on the highest boulder blinks a claim sequence every 4 seconds; a small dish on the refinery tracks a distant blue Earth.
- The cutter occasionally stalls on a hard metal chunk, the beam flickering, and its robot steps back to reposition.
- The scale reads at a glance: a truck-sized hopper, a car-sized cutter robot, a person-sized miner.

#### CONTROLS AND CAMERAS
- Compact controls only: spin rate, mining activity, dust intensity, a cutaway view that slices the asteroid open to show boulder packing and voids, and photo mode.
- Camera presets: hero wide shot, cut-face close-up, miner's shoulder, refinery intake, tether midpoint and full-body orbit.
- Orbit, pan and zoom work immediately with soft inertia; reset returns to the exact opening view.
- The cutaway exposes real interior structure, not a hollow model.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Boulders are instanced with per-instance shape variant, scale, tint and orientation from a small merged hull set, so 2,500 bodies cost a handful of draw calls.
- LOD tiers: distant boulders collapse to simplified hulls, near boulders gain fracture facets, and only the active cut face carries the detailed interior shader.
- Dust plume and sparks run as GPU particles with fixed pools and precomputed ballistic arcs.
- devicePixelRatio clamped to 2. The quality selector cuts loose fragments, dust particles and spark counts before it ever cuts boulder count, the cut face or the ore material.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a hard, bright, working claim in the dark, close enough to feel the hot rock.
```

</details>

<a id="prompt-08"></a>

<details>
<summary><strong>08. Europa's Geysers - The Plumes of the South Pole</strong></summary>

Europa's south pole geysers, with ballistic ice grains, tiger stripes, chaos terrain and Jupiter overhead.

```text
Create a maximum-ambition Three.js planetary spectacle of Europa erupting at its south pole: a cracked ice moon with rust-red tiger stripes splitting open, columns of water vapour and ice grains rising hundreds of kilometres into vacuum, and Jupiter filling the black sky behind them, banded and luminous. This must not be a blue ball wrapped in fog, a static ice texture, an Earth hot spring with steam, or a grey moon with a few sparkles. It is a living ocean world breathing through its shell.

The goal is countable: four tiger-stripe fractures venting about 80,000 instanced ice grains, each on a ballistic arc under Europa's gravity, over a shell built from 2,000 ridge and crack segments. The signature system is the cryo-plume: a dense jet at the vent that fans into an umbrella, spreads, and rains grains back onto the ice. The signature material is the shell: white-blue water ice, ridged plains, jumbled chaos terrain, and reddish-brown salt stains along the fractures. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE MOON BREATHING IN JUPITER'S LIGHT
- Open low over the south polar horizon, camera at human eye height: a ridge of broken ice blocks fills the lower left foreground, each block casting a long shadow toward the camera.
- In the middle distance a tiger stripe cuts a dark canyon across the plain, and three plumes rise from it and beyond the horizon: hard white columns near the vents, fanning into translucent umbrellas.
- Jupiter hangs enormous upper right, half lit, cream and rust belts modelled with cloud relief, and a tiny Io glows yellow near its limb.
- The sun is a small hard disc low on the left, rim-lighting plume tops and ice edges; stars show through the upper plumes. A probe with two solar wings and a radar boom crosses the left plume. No menus or reveal.

#### THE CRYO-PLUMES - WATER AS ARCHITECTURE
- Each vent is a point source with a narrow launch cone: dense and fast at the base, slowing with height, then falling into a spreading ring as the umbrella.
- 80,000 grains split unevenly across four vents, so their shapes differ: one tall thin column, one wide low curtain, two mid-sized umbrellas.
- Real values: exhaust speeds of 400 to 700 m/s, apex heights of 100 to 200 km, gravity of 1.31 m/s squared. A compressed-time factor keeps every arc visibly ballistic.
- A cool violet-blue glow threads the upper plumes where grains are ionized by Jupiter's magnetic field, pulsing with it, never brighter than the sunlit ice.
- Grains that fall back land as bright frost, and vent lips carry a fresh white rim against the salt-stained walls.

#### THE ICE SHELL - A WORLD OF SCARS
- The surface is built from ridged plains, smooth banded terrain and two chaos regions where the crust is broken into tilted plates frozen in a jumble.
- Tiger stripes are deep clean-walled fractures with parallel ridges on both sides, a darker warm interior, and salt stains fading outward in feathery layers.
- Colour follows geology: blue-white clean ice on ridges, pale amber on plains, rust and copper along stripes and chaos margins, never uniform white.
- At close range the ice shows grain, fracture lines, tiny pits and pressure ridges; from orbit the patterns read as a world map.
- Jupiter is a full procedural sphere with zonal belts, turbulent eddies and a soft terminator.

#### MOTION IN MANY SYSTEMS
- The four plumes pulse on Europa's tidal cycle every 60 seconds, slightly out of phase, one calming as another strengthens.
- Grains follow ballistic arcs with lifespans of 8 to 20 seconds, and the umbrella rings ripple outward continuously.
- Jupiter's cloud belts shear at different speeds, a full belt drift every 20 seconds, with eddies turning inside.
- The terminator crawls across the foreground over about 90 seconds, changing the shadows on the ice blocks.
- The probe crosses in about 25 seconds, rolling slowly to keep its antenna pointed; the violet glow flickers every 2 to 4 seconds.

#### LIVING DETAIL AND SCALE
- The probe is the witness: as it crosses the left plume, a small counter ticks over with grain hits and its running lights dim and recover.
- Ice blocks the size of buildings lie near the foreground ridge, so camera height and plume heights read at once.
- Salt crystals on the near ridge glitter as tiny bright facets, and a drift of vent frost sits on the lee side of a boulder, showing which way the vents push.

#### CONTROLS AND CAMERAS
- Compact controls only: tidal phase that drives the plume pulse, plume density, a thermal overlay that tints fractures by warmth, probe pass, and photo mode.
- Camera presets: surface hero, inside the plume, south pole orbit, probe chase, macro vent close-up and Jupiter-framed wide.
- Orbit, pan and zoom work immediately with soft inertia; reset returns to the exact opening view.
- Dragging the tidal phase scrubs all plumes together, forward and backward, with no popping.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Plume grains are one instanced system with ballistic motion computed in the vertex shader from launch time, speed and direction; the CPU never touches each grain.
- LOD tiers: far draws plumes as soft layered billboards, mid draws every grain, near adds glowing frost and streaks. The shell uses merged ridge geometry with a detail shader.
- devicePixelRatio clamped to 2. The quality selector cuts grain counts, glow layers and eddy detail before it ever cuts plume shape or the ice and salt material.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a quiet ocean world that suddenly feels alive, breathing through its scars.
```

</details>

<a id="prompt-09"></a>

<details>
<summary><strong>09. Io - The Moon That Rains Fire</strong></summary>

Io's umbrella plumes, drifting lava lake plates and sulfur plains under Jupiter.

```text
Create a maximum-ambition Three.js volcanic spectacle on Io, the moon of fire: a world of sulfur yellow, rust red and black basalt hanging in front of Jupiter, its limb crowned by umbrella plumes hundreds of kilometres tall, its surface cracked into lava lakes and glowing fractures. This must not be a generic volcano with smoke, a yellow ball with red dots, a lava shader on a sphere, or a dark scene of orange particles. It is the most volcanically violent body in the solar system, seen as a real place.

The goal is countable: 900 instanced crust plates drifting across three lava lakes, four umbrella plumes carrying 50,000 grains each, and one 18 km mountain range that dwarfs everything human in frame. The signature system is the umbrella plume: a tight jet rising straight in vacuum, hitting its apex, and collapsing into a spreading ring while its shadow falls on the plains. The signature material is sulfur: matte yellow frost, rust-red deposits, glassy black lava crust and white-hot orange melt. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - A MOON ON FIRE ABOVE JUPITER
- Open from low orbit over the limb: Io's horizon crosses the lower third, a patchwork of yellow, ochre and rust, a lava lake glowing in the foreground, dark fractures trailing toward night.
- On the limb left of centre, a colossal umbrella plume rises against black space, white-yellow at the vent and thinning to a translucent veil at its top; a smaller plume stands farther right.
- Jupiter fills the upper half with cream, rust and muted gold belts, turbulent eddies, and Io's soft round shadow crossing one band.
- Sun from the right at a low angle throws long mountain shadows. A small sensor station with a dish and blinking beacon stands on the near ridge, tiny beside the lava. No menus or reveal.

#### THE UMBRELLA PLUMES - MOLTEN ROCK IN VACUUM
- Each plume launches 50,000 grains at roughly 1 km/s, rising 100 to 400 km and falling into a ring; colour shifts from white at the vent to pale yellow at the top.
- The column is dense and narrow at first, then widens at the apex into a broad parasol, with a faint skirt of falling grains.
- Plume shadows are real: each umbrella casts a soft round shadow that slides across the plains as the sun angle changes.
- Four plumes at different sizes, one giant, one tall and thin, two small fountains, give the horizon rhythm instead of repetition; each vent sits in a shallow glowing pit.

#### THE SULFUR LANDSCAPE - A PAINTED WORLD THAT IS REAL
- Three lava lakes sit in dark basins: black crust broken into plates over orange melt, bright cracks at the edges, and a fountain at the hottest corner.
- The 900 plates drift apart, tilt and founder into the melt at the lake rim, replaced by fresh crust from the centre.
- Sulfur flows radiate from vents as long lobed aprons, colour shifting from bright yellow near the source to red-brown farther out.
- Mountains are tall tilted blocks with sulfur frost on their cold tops; no impact craters exist, because Io's surface is too young.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Real values: gravity of 1.80 m/s squared, plume heights of 300 to 500 km, plume speeds of about 1 km/s. Io's surface turns over constantly, so no impact craters survive.
- Ballistic arcs are computed from gravity and launch speed; time is compressed about tenfold so plumes pulse in seconds instead of hours.
- Lava glows at about 1,400 to 1,600 kelvin, so cracks read white-orange while sulfur plains stay matte and cold. Distances are compressed; relative sizes never are.

#### MOTION IN MANY SYSTEMS
- Plumes pulse every 25 to 40 seconds, each on its own phase, so one is always at full height.
- Lake plates drift, tilt and founder at about one plate every 2 seconds, while the fountain surges every 5 seconds.
- Bright cracks pulse in an 85 second thermal tide, strongest near the limb.
- Jupiter's belts drift at different rates, and Io's shadow crosses one band every 45 seconds.
- The station antenna turns slowly, its beacon blinks every 2 seconds; night-side lava veins glow and dim in slow waves.

#### LIVING DETAIL AND SCALE
- The sensor station tells the scale story: a tripod, a dish, a probe and gold foil are all a person could carry, and the nearest plume is taller than Everest.
- A six-wheeled crawler works the lake edge with an extending sampling arm, its lights flickering whenever the fountain surges.
- Sulfur flakes settle on the foil shield and the crawler's back, then blow off in the next vent gust.

#### CONTROLS AND CAMERAS
- Compact controls only: volcanic activity, lava lake crust speed, magma glow, sensor beacon on and off, and photo mode.
- Camera presets: limb hero, plume base, lava lake level, dark-side lava veins, crater overlook and Jupiter-framed wide.
- Orbit, pan and zoom work immediately with soft inertia; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Plume grains are GPU particles on precomputed ballistic arcs; 200,000 grains cost one draw call. Lake plates are instanced with tilt updated in the vertex shader over one melt shader.
- LOD tiers: far renders plumes as layered billboards, mid adds grains, near adds grain streaks and sulfur frost.
- devicePixelRatio clamped to 2. The quality selector cuts grain counts, night-side glow layers and Jupiter eddy detail before it ever cuts plume shape, lava crust or sulfur material.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a moon that looks painted and behaves like a furnace.
```

</details>

<a id="prompt-10"></a>

<details>
<summary><strong>10. Pulsar - The Lighthouse at the End of the Galaxy</strong></summary>

A millisecond pulsar as a lighthouse, with two tilted beams, plasma sparks and a light cylinder at 76,000 km.

```text
Create a maximum-ambition Three.js portrait of a millisecond pulsar: a city-sized neutron star spinning 625 times every second, two blasts of radiation sweeping from its magnetic poles like a lighthouse, and the viewer hanging just outside the light cylinder as a beam swings toward the camera. This must not be a glowing ball with two spotlights, a planet with a searchlight, a textbook arrow, or a swirl hiding the star. It is nature's most precise clock and strongest magnet, as a place.

The goal is countable: one star 24 km across, two beams, 1,200 glowing field-line strands and 60,000 plasma sparks crawling along them. The signature system is the lighthouse: two opposed beams locked to the magnetic axis, tilted 40 degrees from the spin axis, so each sweeps a wide cone as the star turns. The signature material is the neutron star surface: ionized iron crust, blazing polar caps and molten cracks, bent by gravity so more than half of it shows at once. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE LIGHTHOUSE ALREADY TURNING
- Open just outside the light cylinder in the equatorial plane: the neutron star sits small, blue-white and searing left of centre, polar caps blazing.
- One beam swings toward the camera, a tight cone of pale violet-white light with a hot core, a faint halo and spiral ribs.
- Curved field lines arc from the poles and close around the equator, dotted with sparks; beyond them a filamentary supernova remnant breathes in rust and teal.
- The Milky Way slants across a star field; far lower right, on a dark planet, a small dish array tracks the star. Light comes only from the pulsar and the remnant. No menus, titles, loading screen or reveal.

#### THE LIGHTHOUSE BEAMS - TWO CONES ON A TILTED AXIS
- Each beam starts at a polar cap about 2 km wide and opens to a 15 degree half-angle, with a hard bright core and soft skirt.
- The beam axis follows the magnetic axis, tilted 40 degrees from the spin axis; an axis line and equator ring show only with the field overlay on.
- The sweep is the show: the cone crosses the camera every rotation, flooding the frame for a beat, then leaves the field lines dim.
- Spiral ribs wrap the beams because the emission region lags the rotation. When a beam sweeps the observer planet, its dish lights pulse.

#### THE NEUTRON STAR AND MAGNETOSPHERE
- The crust is a 12 km sphere of cracked iron plates, hot spots and molten seams, polar caps feeding the beams.
- About 1,200 field-line strands arc out to the light cylinder; closed lines hold plasma sparks, open lines carry them away.
- The light cylinder is a luminous boundary at 76,000 km, where corotating field lines would reach light speed; the field bends back there into a thin current sheet.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Real values: a spin period of 1.6 milliseconds means 625 rotations per second, and the equator moves at about 0.157 times the speed of light.
- The light cylinder radius is c times period over two pi, about 76,000 km; corotating beams cannot exist beyond it.
- Surface gravity is about 200 billion times Earth's, and light bends enough that more than half the star shows at once; the limb shader bends the view to match.
- The beams are radio emission from open field lines, drawn pale violet-white so the geometry reads. Real spin is too fast for the eye, so the scene runs slow; readouts show the slow-motion factor, period and beam tilt.

#### MOTION IN MANY SYSTEMS
- At the default slow-motion factor of 1/500, one rotation takes 0.8 seconds, and the beams sweep with it.
- Plasma sparks crawl along closed field lines in 1 second loops, bunching at the polar caps.
- The current sheet ripples every 2 to 3 seconds; field lines shiver with the rotation.
- The remnant's inner shell pulses every 30 seconds while filaments creep outward.
- The distant dish array flashes in time with the pulses it receives; star sparkles twinkle out of phase.

#### LIVING DETAIL AND SCALE
- The observer planet is the human story: a dark rocky world in the corner, a dozen dishes, a lit hut and a cable, flashing together when the pulse arrives.
- A thin 24 km scale ring sits around the star; the pulsar is smaller than a city.
- A research probe drifts near the light cylinder, its lights dimming when a beam sweeps past and recovering after.

#### CONTROLS AND CAMERAS
- Compact controls only: slow-motion factor, beam tilt from 10 to 90 degrees, field-line overlay, remnant brightness and photo mode.
- Camera presets: beam crossing hero, polar cap close-up, light cylinder edge, remnant wide shot, observer planet view and top-down spin axis.
- Orbit, pan and zoom work immediately with soft inertia; reset returns to the exact opening view.
- Beam tilt decides when the beam crosses the camera; a readout explains the sweep.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Field lines are merged tube geometry with a flow shader; 1,200 strands cost a few draw calls, and sparks are GPU points sliding along them.
- Beams are nested additive shader cones, not volumetric raymarches; the crust is one sphere with a procedural crack shader and a bent-view limb glow.
- LOD tiers: far collapses field lines to a few glowing shells, mid shows all strands, near adds sparks and crust detail.
- devicePixelRatio clamped to 2. The quality selector cuts sparks, remnant filaments and star density before beam geometry, the crust material or the bent-view limb.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a dead star turned into a clock so precise it feels like the heartbeat of the galaxy.
```

</details>

## Project Hail Mary Inspired

<a id="prompt-11"></a>

<details>
<summary><strong>11. Astrophage Migration - The Dark Tide on the Sun</strong></summary>

Astrophage as a dark, oily tide of 300,000 cells streaming across the Sun toward a collector probe.

```text
Create a maximum-ambition Three.js visualization of Astrophage migrating across the Sun: a dark tide of single-celled life streaming over a boiling photosphere toward a small research probe, turning a star into a living harvest. This must not be a flat orange ball with dots sliding over it, a particle screensaver, a flare montage or a black spill painted on a texture. It is a living migration on the surface of a star.

The goal is the visible impression of 300,000 individually shepherded cells: each a dark bead with its own velocity, wake and faint heat signature, gathered into lanes, eddies and dense rivers that bend toward a collector. Achieve this with GPU particles driven by a flow field, shader-driven absorption wakes and instanced near-field cells that resolve into individual bodies at close range. The signature system is the migration swarm; the signature material is the oily, iridescent cell sheen. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE STAR AS A HARVEST FIELD
- Open low over the photosphere at a grazing angle: granulation cells the size of countries rolling beneath the camera, a broad dark river of Astrophage crossing the middle of the frame from the left limb toward a bright collector probe ahead, and the curved limb of the Sun arcing across the top right into black space.
- The light comes from the star itself, from below and behind the cells: every cell is rimmed with orange fire and carries a dark core.
- The edges are full: spicules and small prominences on the horizon, a thinner second lane of cells in the distance, bright magnetic points scattered across the surface.
- No menu, title screen, loading bar or reveal. The migration is already in progress on frame one.

#### THE MIGRATION SWARM - 300,000 CELLS IN FLOW
- The main river spans about two million kilometers across the scene, dense in the middle and fraying into single cells at the edges.
- Lanes are not straight: the flow field bends around granulation upwellings and curls into slow eddies, and lanes split and rejoin like traffic merging.
- Each cell trails a dark absorption wake that lingers for a few seconds and then heals as the photosphere turns over.
- Near the collector, lanes narrow into a funnel and spiral gently into the intake, with bright flashes where a cell is taken.
- At the closest zoom a cell is an ellipsoid a few micrometres across, with a slow internal pulse and a faint warm halo.

#### THE CELL SHEEN - OILY IRIDESCENT MATERIAL
- The signature material is a dark, oil-slick sheen: deep green-black body, thin-film interference banding in violet, teal and bronze at grazing angles, and a hard specular glint from the star below.
- Close cells carry a fine membrane texture, slightly wrinkled, with a faint inner glow that brightens as they absorb light.
- The photosphere is not a noise texture: build it from convective granulation cells with bright walls and dark centers, each blooming and fading over about eight seconds, with pores, faculae and a slow large-scale boil.
- The collector probe is small and human-made: white ceramic hull, gold foil, a ring-shaped intake and a whirling fan of capture light.
- Space behind the limb is true black, with a few hard stars and no nebula.

#### MOTION IN MANY SYSTEMS
- The swarm: 300,000 cells drifting at lane speed, with the river taking about forty seconds to cross the frame.
- Granulation: surface cells bloom and dissolve on roughly an eight-second cycle, each one independent.
- Wakes: dark trails fade over three to five seconds behind every cell.
- Prominences: two or three loops on the limb rise and collapse over twenty to forty seconds.
- The probe: slow station-keeping drift and a capture fan spinning once per second.
- The infrared layer: a heat shimmer over the swarm pulsing on a two-second beat.

#### LIVING DETAIL AND SCALE
- The collector probe is about the size of a bus, so the frame reads at planetary scale while still giving the eye a human-made object to hold.
- A tiny second probe with blinking navigation lights follows the main river at a distance, sampling the stream.
- A small readout on the probe shows infrared brightness rising and falling with the density of the lane ahead.

#### CONTROLS AND CAMERAS
- Migration progress slider: scrubs from the first thin trickle to the full dark tide.
- Sunlight intensity: changes granulation contrast and the brightness of every rim.
- Collection rate: speeds the funnel and the flashes at the intake.
- Infrared view toggle: blends a false-color thermal layer over the swarm, where cells glow warm against the cooler photosphere and the river reads as a bright thread.
- Camera presets: grazing hero, over-the-river chase, probe intake close-up, limb panorama, cell macro, high orbit.
- Orbit, pan and zoom are active at once; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- The far swarm is GPU particles in a single draw call, positioned in the vertex shader from a flow-field lookup.
- Mid and near cells switch to instanced bodies with full material detail within a close radius around the camera.
- The photosphere runs at lower resolution far from the camera and refines beneath it.
- Quality selector cuts particle count, wake length and prominence detail before ever cutting the cell sheen or the lane structure.
- devicePixelRatio clamped to 2, fixed simulation step, no per-frame allocations. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a star being quietly drained by something alive.
```

</details>

<a id="prompt-12"></a>

<details>
<summary><strong>12. The Hail Mary - Spin Gravity in the Centrifuge</strong></summary>

The Hail Mary interior, built around a centrifuge drum whose spin sets the felt gravity for everything loose.

```text
Create a maximum-ambition Three.js interactive interior of a small interstellar ship, the Hail Mary, built around one rotating centrifuge drum: a cramped, hand-repaired home where spin decides which way is down. This must not be a generic sci-fi corridor, a glossy spaceship bridge, a static cutaway diagram or a zero-gravity room where objects float without cause. It is one working ship interior where gravity is manufactured by rotation.

The goal is the visible impression of a ship built by people in a hurry: about 4,000 individually placed objects across three decks, each catching light, sliding, rattling or breathing with the drum. Achieve this with instanced fittings, merged hull geometry, LOD decks that refine near the camera and a live gravity model driven by the spin rate. The signature system is the centrifuge drum and its gravity gradient; the signature material is scuffed painted metal, taped notes and hand-made repairs. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - HOME, ALREADY SPINNING
- Open inside the centrifuge drum, standing on the curved floor with the camera tilted slightly to feel the bend: a long lab bench with glassware and a row of experimental plants in trays stretches ahead, a ladder and hatch lead up to the hub, and the far side of the drum arcs overhead with desks, strap harnesses and taped notes hanging inverted above.
- Light comes from warm strip lamps along the drum ribs and one round porthole on the far wall, where stars and a smear of orange nebula drift past.
- Soft mist from a humidifier catches the light, a pair of work boots sits under the bench and a sticky note flutters on a rail.
- No menu, title screen, loading bar or reveal. The drum is already turning on frame one.

#### THE CENTRIFUGE - SPIN MAKES THE GRAVITY
- The drum is a cylinder about four metres in radius, ribbed with box beams, with the lab deck on its inner wall and the hub at its center.
- Everything loose obeys the spin: dropped tools fall outward along the drum radius, water pours in a curve, dust drifts and settles against the floor, and loose cables hang outward.
- Effective gravity follows the real relation a = w^2 r, so a spin slider from 0 to 1 g changes both the pull and the feel of every moving object; at zero the same objects drift and bounce.
- The hub is weightless: a camera passing through shows the transition where objects lose their weight and begin to turn slowly.
- The drum has real depth behind the lab: storage lockers, a tool wall, cable trays, a hatch with a hand-wheel and a tiny sleep alcove with a strapped blanket.

#### THE SHIP MATERIAL - TAPED METAL AND MAKESHIFT REPAIR
- Walls are painted panels in off-white and faded teal, scuffed at handle height, with rivet rows, seams, chipped edges and bare-metal scratches.
- Wooden crates, duct tape, zip ties, handwritten labels and patched cable runs sell the hurry of the build; nothing looks factory new.
- Plants are real procedural growth: small leafy plants, one with a yellowed leaf, one with a new shoot, one climbing a string trellis.
- Glassware has real thickness and refraction: beakers, sample jars and a cylindrical tank with drifting bioluminescent specks.
- Through the porthole the starfield slides and rotates at the same rate as the drum, so the sky turns slowly around the viewer.

#### MOTION IN MANY SYSTEMS
- The drum turns at about four revolutions per minute at full spin, with the sky sweeping past the porthole.
- Loose objects follow the gravity model: a pen rolls, a dropped pack settles, and at zero g they drift.
- A water globule escapes a beaker and breaks into spheres on a two-second cycle, then reforms.
- The plant row sways in a small ventilation draft that pulses every three seconds.
- Indicator lights blink on a clock-like pattern, and the humidifier breathes mist in and out over six seconds.
- At the hub, the hatch wheel turns slowly, once every twenty seconds.

#### LIVING DETAIL AND SCALE
- Handwritten notes, plant doodles, a coffee-stained checklist and a small calendar with crossed-out days make the ship feel inhabited.
- A sleeping berth holds a strapped blanket and a pair of reading glasses fixed on a Velcro patch.
- A tiny striped toy cat sits taped to a shelf as a mascot, rocking as the drum turns.
- Scuff marks trace a daily path on the floor.

#### CONTROLS AND CAMERAS
- Spin slider from 0 to 1 g, showing the resulting effective gravity and changing every loose object with it.
- Deck selector: lab, centrifuge drum, hub, control deck.
- Porthole view: blends between the interior view and a look out at the passing stars.
- Overhead lamp warmth slider.
- Camera presets: drum hero, bench close-up, look up the curve, hub transition, porthole frame, control deck.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Hull and fittings use merged static geometry per compartment; loose props and plants are instanced.
- Gravity is computed per loose prop on the CPU for a small active set and baked into shader offsets for background clutter.
- LOD refines the current deck to individual rivets and lets far compartments fall back to simplified shells.
- Quality selector reduces prop count, plant detail, glass refraction samples and mist before ever cutting the drum geometry, the gravity model or the material finish.
- devicePixelRatio clamped to 2. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a small, cluttered home falling forever around its own center.
```

</details>

<a id="prompt-13"></a>

<details>
<summary><strong>13. First Contact in the Tunnel - The Xenonite Model</strong></summary>

A human astronaut and a spider-like alien engineer building a xenonite ship model across a table, metre by metre.

```text
Create a maximum-ambition Three.js scene of first contact inside a docking tunnel between two ships: a human astronaut and a spider-like alien engineer meet across a small table, building a model of a ship out of translucent xenonite while two atmospheres press against each other a metre apart. This must not be a monster confrontation, a glowing telepathy light show, a generic alien cave or a metal table with a toy on it. It is a quiet, tense, careful meeting between two engineers who cannot breathe each other's air.

The goal is the visible impression of a bridge built from small parts: about 300 individually fitted xenonite bars, spheres and struts that slide, lock and rearrange on the table into a working model of a spacecraft, with about 120,000 motes of gas and frost caught in the light at the boundary layer. Achieve this with instanced model parts, a refractive glassy signature material, GPU particles for the gas interface and shader-driven edge stress lines. The signature system is the xenonite model; the signature material is xenonite itself. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - TWO WORLDS AT ONE TABLE
- Open just above table height, looking across the model from the astronaut's side: on the left the oxygen-side wall is cool white with cable bundles and a faint blue haze; on the right the alien side is amber with dense ammonia haze, condensation on ribs and frost on cold metal.
- At the center, the xenonite model stands half built on a slate table: a spine of clear bars, a chain of spheres, and one sphere held up by six thin limb tips.
- The light is low and practical: a magnetic lamp on the table, an amber glow from the alien side and a white strip behind the camera, all refracted by the model into caustics on the slate.
- No menu, title screen, loading bar or reveal. Both hands and limbs are already working on frame one.

#### THE XENONITE MODEL - A SHIP YOU CAN TOUCH
- The model is a real assembly about 1.2 metres long, built from a few hundred parts: rods, rings, spheres, flat plates and curved shells that click into sockets.
- Every few seconds the alien engineer picks a new part with a limb tip, carries it over, rotates it and seats it with a soft chime, so the structure grows toward a complete spacecraft.
- The build is legible from the first look: a spine, a chain of bulbous tanks, a ring, a model of the tunnel and a tiny human ship.
- The astronaut answers by sliding a slate forward with chalk marks: numbers, a circle, an arrow. The alien taps back, and the model's parts tremble with each tap.
- The model never stops being touched: a part is always being adjusted, tested or turned by a limb.

#### THE XENONITE MATERIAL - CLEAR AND STRONG
- Xenonite is glass-clear but not glass: a hard cold luster, sharp edges, internal stress lines that glow faintly cyan near joints, and seams that look grown rather than cut.
- Light through the model splits into caustics and faint rainbow fringes on the slate, with refraction and depth sorting so stacked parts stay legible.
- The alien side shows its world: amber fog, droplets running down cold ribs, patches of frost and tiny heater coils glowing orange.
- The human side is worn but clean: white panels, blue tape labels, a fire extinguisher bracket and a hand-drawn diagram.

#### MOTION IN MANY SYSTEMS
- The model build: one new part seated every three to five seconds, with a soft rebound.
- Taps: bursts of three to seven quick taps that travel through the table and make the xenonite parts ring.
- The gas boundary: 120,000 motes drifting and curling where the two atmospheres meet, on a six-second cycle.
- Condensation: droplets form and run down the alien-side ribs every few seconds, and frost fans creep along cold edges.
- The alien engineer: jointed limbs with their own timing, one carrying parts, one tapping, one resting.
- The human: steady breathing, a hand adjusting the lamp, a pen turning in the other hand.

#### LIVING DETAIL AND SCALE
- The alien engineer is about the size of a large dog, with a carapace of grey-brown shell plates, jointed limbs and a cluster of small dark eyes that catch the xenonite light.
- The astronaut wears a simple soft suit with a clear helmet; breath fogs the visor every few seconds.
- A xenonite sphere the human was given to hold rests beside the slate with a fingerprint smear on it, and a dried moss tin on the far side shows two homes in one tunnel.

#### CONTROLS AND CAMERAS
- Gas boundary slider: moves the interface between the two atmospheres toward one side or the other.
- Tap rhythm: sets the pace and pattern of taps from the alien limb.
- Table lamp: dims or warms the lamp to study the xenonite caustics.
- Camera presets: table hero, astronaut shoulder, alien side, xenonite macro, tunnel wide, top-down model.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Model parts are one instanced set with per-part transforms; each new part animates from the limb tip to its socket.
- Refraction on xenonite uses a screen-space pass limited to the model and near translucent parts, not the whole scene.
- Gas motes are GPU particles in one draw call; condensation is a shader streak layer on the ribs.
- Quality selector cuts gas motes, moisture streaks and refraction samples before ever cutting the model or the xenonite material.
- devicePixelRatio clamped to 2. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: two strangers building a bridge one clear bar at a time.
```

</details>

<a id="prompt-14"></a>

<details>
<summary><strong>14. Blip A - The Ship That Breathes Ammonia</strong></summary>

The alien ship Blip A docked to the Hail Mary, venting cold ammonia vapor beside the orange star Tau Ceti.

```text
Create a maximum-ambition Three.js exterior portrait of an alien spacecraft docked nose to nose with the Hail Mary beside a glowing orange star: a rough ship shaped like a chain of beads that vents cold ammonia vapor into space, held to the human ship by one short flexible tunnel. This must not be a sleek saucer, a generic sci-fi cruiser, a fleet battle or a still shot of two models. It is two very different ships meeting, one of them visibly breathing.

The goal is the visible impression of about 30,000 surface plates, seams, rivets and vents across the alien hull, with about 90,000 vapor particles and ice crystals streaming from its vents and catching starlight. Achieve this with instanced hull modules, shader-driven vapor sheets and GPU particles for the plumes, plus merged geometry for the human ship and LOD rings for both hulls. The signature system is the ammonia venting; the signature material is the alien ship's pitted, hand-forged-looking alloy with xenonite windows. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - TWO SHIPS AND ONE THREAD
- Open on a three-quarter wide shot with the alien ship filling the left two thirds and the human ship small and pale on the right: the alien ship is a chain of seven bulbous tanks and collar rings, and the tunnel is a short ribbed tube connecting its nose to the human airlock.
- Behind them, the orange star Tau Ceti sits low and out of focus, rimming every seam with warm light while a cold blue key light from off frame picks out the vapor.
- The frame is full: venting plumes drifting up from the alien hull, a thin glitter of ice crystals, the human ship's solar panels and the dark curve of a distant planet at the lower edge.
- No menu, title screen, loading bar or reveal. A vent is already open and the ships are already drifting slightly on frame one.

#### THE VENTING - A SHIP THAT BREATHES
- Ammonia vapor leaves through 18 vents and seams in pulses, not a constant spray: each plume blooms for about two seconds, slows, curls and fades over ten.
- Vapor is cold and heavy: it hugs the hull at first, slides along the curve of each tank, then rises into a thin lit sheet before dispersing into vacuum.
- Ice crystals form inside the plumes, twinkle briefly and drift away as a fine glitter around the ship.
- Some vents leak in a slow steady thread and others burst; their timing is phase-shifted so the ship appears to breathe unevenly along its length.
- At the dock, a faint cold haze bleeds from the tunnel seam and is carried away by slow station-keeping thrusters.

#### THE ALIEN HULL - PITTED ALLOY AND XENONITE WINDOWS
- The hull is built from rough tank modules: pitted, uneven, hammered-looking metal in dull bronze and grey, with weld beads, patch plates, dents and bolt rings that show it was made by hand in a hurry.
- Windows are xenonite: small thick clear ports with deep green-black bodies, faint internal fractures glowing at the edges and warm amber light inside.
- The collar rings between tanks bristle with pipe stubs, handrails, antenna stubs and little external tanks strapped on with metal bands.
- The human ship is the opposite: clean white cylinders, gold foil, blue solar arrays, a small centrifuge band and tidy antenna masts.
- Light behaves differently on each: the alien metal gathers warm highlights and deep shadows, while the human hull reflects the star cleanly.

#### MOTION IN MANY SYSTEMS
- Vent pulses fire on staggered two-second blooms along the hull, with a full breathing round about fourteen seconds.
- The alien ship rolls slowly, one turn in about ninety seconds, so the vents pass through light and shadow.
- The tunnel flexes and sags slightly as the two ships drift against station-keeping thrusters that puff every six seconds.
- Ice crystals drift and tumble as about 1,000 individual particles in one draw call, with the finest glitter as a shader layer.
- The orange star's corona shimmers behind the hull on a slow five-second ripple.
- One amber window light blinks in a slow irregular pattern, once every few seconds.

#### LIVING DETAIL AND SCALE
- A tiny figure stands at one xenonite window near the tunnel, its silhouette visible for a moment against the amber light.
- Scale is carried by the tunnel rib spacing and the human airlock hatch, both about human height.
- A small docking beacon on the alien nose blinks red on the human side and amber on the alien side.

#### CONTROLS AND CAMERAS
- Vent rhythm: from slow breathing to a heavy purge, changing plume timing, size and ice count together.
- Tunnel flex: adds or removes relative drift between the ships.
- Roll speed: from locked to a slow one-turn-per-ninety-seconds roll.
- Camera presets: dock hero, alien hull sweep, vent macro, human ship side, tunnel close-up, wide with star.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Hull modules are instanced with per-instance plate variation; weld, dent and patch detail lives in the signature material shader.
- Vapor plumes are GPU particles plus a soft shader sheet that dissolves into particles at close range.
- Two LOD tiers per hull swap detail by distance; ice glitter is a single shader layer.
- Quality selector cuts ice count, plume particle density and far hull detail before ever cutting vent timing, the hull material or the xenonite windows.
- devicePixelRatio clamped to 2. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a strange ship breathing quietly beside ours in the dark.
```

</details>

<a id="prompt-15"></a>

<details>
<summary><strong>15. The Petrova Line - A Trail of Infrared Light Between Stars</strong></summary>

The Petrova line as a braided stream of 400,000 dark cells, seen in visible light and in a thermal view.

```text
Create a maximum-ambition Three.js visualization of the Petrova line: an unbroken narrow highway of dark single-celled life streaming from the Sun across light years toward the orange star Tau Ceti, made visible as a warm thread of infrared light. This must not be a comet tail, a single laser beam, a dotted line on a star map or a particle demo with no direction. It is a river of life between two stars, seen at two scales at once.

The goal is the visible impression of 400,000 cells in a thread and one small ship riding it: each cell a dark speck in visible light and a warm ember in thermal view, flowing in a dense braided stream only a few hundred thousand kilometers wide and billions of kilometers long. Achieve this with GPU particles along a curved stream guide, shader-driven infrared glow, instanced near cells and LOD bands for the far thread. The signature system is the two-view stream; the signature material is the dark cell body and its 25-micrometre thermal sheen. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - A THREAD BETWEEN TWO SUNS
- Open behind and slightly above the small ship, looking down the length of the Petrova line: the Sun is a blazing disk at the lower left behind the camera's shoulder, the thread runs straight from the foreground into the distance, braided and gently woven, and Tau Ceti is a small orange star near the vanishing point.
- The ship sits just above the thread with running lights on, its hull lit warm on one side by the Sun and cold blue on the other by starlight.
- The edges are full: a slow drift of fine dark cells off the main stream, a faint magnetic filament of the solar wind bending the thread at its root, and sharp stars all around.
- No menu, title screen, loading bar or reveal. The stream is already flowing on frame one.

#### THE STREAM - 400,000 CELLS IN A BRAIDED HIGHWAY
- The thread is 400,000 cells wrapped into about thirty rotating strands that weave slowly around each other, densest at the core and thinning to stray cells at the edge.
- Near the ship, cells resolve into individual dark ellipsoids with rim light and a faint heat halo; far away they merge into a soft glowing line.
- The stream is not rigid: density waves travel from the Sun outward, and the thread bends gently around the ship's wake as if the ship parts the flow.
- In visible view the thread reads as dark specks against starlight; in thermal view the same cells glow orange-white at 25 micrometres and the thread becomes a bright ribbon.
- A faint flow field carries strays back into the stream; about one cell in fifty peels off and rejoins farther along.

#### THE CELL AND THERMAL MATERIAL
- The visible cell is nearly black with a green-bronze oil sheen, a soft top highlight and a very faint warm rim from absorbed starlight.
- The thermal layer is shader-driven: cells glow on a blackbody-like ramp from deep red at the cool edge to white-yellow at the hot core, while the ship's hull radiates dimmer and cooler.
- The Sun is procedural: granulation, a corona, soft rays and a bright inner ring, seen from far enough away to be a disk.
- Tau Ceti is a compact orange star with its own faint corona and a tiny planet dot that crosses near it.
- The ship is small and human: white hull, a single ring section, blue solar panels and a red running light.

#### MOTION IN MANY SYSTEMS
- The braid rotates one strand spacing every eight seconds, so the thread slowly twists as it flows.
- Density waves travel outward along the thread in about twelve seconds while individual cells flow the other way.
- The ship bobs gently above the stream, drifting about one hull-length every ten seconds.
- Stray cells peel off and rejoin on paths of five to nine seconds.
- The thermal layer shimmers with a slow heat pulse every three seconds.
- Distant stars show a faint parallax drift as the ship moves, and Tau Ceti grows brighter over the full travel.

#### LIVING DETAIL AND SCALE
- The ship is the scale anchor: about forty metres long, with tiny lit windows, an antenna mast and a rotating dish.
- A small canister of sampled cells glows on an external rack, the warmest thing on the hull.
- A single spent cell drifts past the camera window at one point in the travel, close enough to show its wrinkled membrane.
- The Sun shrinks to a bright star and Tau Ceti swells to a disk as the travel slider moves.

#### CONTROLS AND CAMERAS
- Thermal view blend: smoothly mixes visible light and infrared, with a readout of the 25-micrometre band.
- Travel progress: scrubs the whole journey from the Sun's edge to the outskirts of Tau Ceti.
- Stream density: from a thin trickle to the full flood.
- Camera presets: ship chase, inside the stream, thermal hero, Sun departure, Tau Ceti arrival, wide side view.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Far cells are GPU particles in one draw call along a stream guide texture; near cells are an instanced set around the ship.
- The thermal layer is a shader pass that reads the same particle data, so both views stay in sync.
- LOD bands shorten the braid and merge cells into a ribbon beyond a set distance.
- Quality selector cuts particle count, stray cells and star twinkle before ever cutting the braid, the thermal look or the two-star composition.
- devicePixelRatio clamped to 2. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a road of living dust from one sun to another, and one small ship on it.
```

</details>

<a id="prompt-16"></a>

<details>
<summary><strong>16. Taumoeba Bloom on Adrian - The Ocean That Eats the Dark</strong></summary>

A speculative Taumoeba bloom eating dark Astrophage slicks on the ocean world Adrian, from orbit down to a cellular lattice.

```text
Create a maximum-ambition Three.js visualization of an alien ocean world, Adrian, where a bloom of single-celled Taumoeba spreads across dark Astrophage slicks and eats them: a violet-green tide of life advancing over black water under an amber sky. This must not be an Earth ocean with green paint, a flat glowing texture, a microbiology slide show or a monster scene. It is a speculative world ecology shown from orbit down to microscope, built from imagined biology rather than measured data.

The goal is the visible impression of a living front: about 60,000 floating mats and bubbles across a 40-kilometre bay, a bloom edge 200 kilometres long that advances in curling lobes, and, in macro view, a cellular lattice of about 9,000 translucent cells feeding on a black film. Achieve this with instanced floating colonies, shader-driven bloom fronts and GPU bubbles, plus a separate macro layer for the lattice. The signature system is the advancing bloom front; the signature material is the translucent violet-green Taumoeba mat. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE TIDE COMES IN VIOLET
- Open about 300 metres above the bay at a low angle: a dark, oily Astrophage slick covers the left half of the water, a broad bloom of violet-green mats covers the right, and the curved front between them winds from the foreground toward distant sea cliffs.
- An amber sky with layered haze hangs above, and a small orange sun sits behind thin cloud on the horizon, laying a warm path across the water.
- The edges are full: sea cliffs with thin waterfalls, drifting ice floes along the shore, a small sample capsule hanging on a cable in the lower right and a few cloud shadows crossing the bloom.
- No menu, title screen, loading bar or reveal. The front is already moving and bubbling on frame one.

#### THE BLOOM FRONT - A LIVING WAVE
- The front advances as curling lobes, about one metre per second in the scene, with tendrils and eddies that curl around bubbles and slick fragments.
- Where bloom meets slick, the black film thins, breaks into fragments and disappears under a froth of bubbles; a soft violet glow brightens at the contact line.
- Mats vary: thin translucent sheets, thick wrinkled rafts, long ropes and rings; they drift on the swell and fold over themselves.
- About 60,000 instanced mats and 20,000 bubble events are spread across the bay, densest at the front and thinning toward the open sea.

#### THE TAUMOEBA MATERIAL - VIOLET-GREEN TRANSLUCENT MAT
- The mat is a translucent membrane: deep violet where thick, sea-green where thin, with iridescent edges, fine veins and trapped gas beads.
- The slick is the opposite: an almost black, glossy oil film with slow rainbow sheen, sticky ropes and matte patches where it is old.
- Water is a real moving surface: swell, chop, whitecaps across the front and a warm scatter of sky color, with depth showing the dark film below.
- The sky is layered in amber, ochre and pale violet haze, with a soft sun disc, high cloud and faint stars near the zenith.
- Sea cliffs are dark basalt with pale mineral bands and small ice or salt shelves at the waterline.

#### MOTION IN MANY SYSTEMS
- The bloom front advances with a visible lobe cycle of about six seconds, while the whole bay is overtaken over roughly two minutes.
- Mats drift, rotate and fold on a slow three-second swell.
- Bubbles rise at the contact line in bursts of half a second, and a fine mist lifts from the froth.
- Clouds drift across the bay over about forty seconds, leaving moving shadows on the water.
- The sample capsule sways on its cable over four seconds and its small light blinks.

#### LIVING DETAIL AND SCALE
- The sample capsule is the human anchor: a small titanium cylinder with a glowing sample window, lowered into the bloom on a thin cable.
- Macro view reveals the cellular lattice: about 9,000 translucent cells packed like foam, each with a dark core and a glowing rim where it touches a black speck.
- In macro, one Astrophage cell is surrounded by three Taumoeba cells, and the black speck dims as it is consumed.
- A drifting raft carries a sensor buoy with a blinking amber light; a distant glider crosses the sky at the end of the shot.

#### CONTROLS AND CAMERAS
- Bloom progress: scrubs from the first violet patches to a bay almost cleared of black slick.
- Macro zoom: moves from orbital view down to the cellular lattice, then a single feeding contact.
- Oxygen level: more oxygen makes the bloom pale, withdraw and die back, and dark slick spreads again.
- Time of day: amber noon, long dusk, and deep violet night with bioluminescent mats glowing.
- Camera presets: front hero, orbital overview, slick macro, capsule close-up, cliff panorama, cellular macro.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Mats are instanced with per-instance shape and color variation; the front itself is driven by a shader mask, so it costs the same at any size.
- Bubbles and mist are GPU particles in one draw call; the macro lattice is a separate instanced layer shown only when zoomed in.
- Water uses a multi-scale wave shader with LOD lowering far wave detail.
- Quality selector cuts mat count, bubbles, cloud detail and wave octaves before ever cutting the bloom front, the Taumoeba material or the macro transition.
- devicePixelRatio clamped to 2. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a quiet ocean where something small is eating the dark, one cell at a time.
```

</details>

## Space Visualizations II

<a id="prompt-17"></a>

<details>
<summary><strong>17. Titan - The Sea Under an Orange Haze</strong></summary>

Titan's methane sea, pebble shore and a descending parachute capsule under a layered orange haze.

```text
Create a maximum-ambition Three.js weather world on Titan: a dark methane sea rolling in slow waves onto beaches of rounded water-ice pebbles, dunes of organic sand behind them, and a small capsule swinging under its parachute above the shallows, all wrapped in a deep orange haze that turns the sun into a soft pale coin. This must not be an Earth ocean with a yellow tint, a flat orange backdrop, a muddy bowl of fog, a static lake, or a brown planet with a label. It is a working weather system on the only moon with a thick air and a sea.

The goal is countable: 140,000 instanced ice pebbles on the beach, a shader sea built from 2,000 overlapping wavelets riding an 8 wave swell, seven haze layers stacked from the ground to the top of the haze, and one capsule descending under its parachute for the whole first minute. The signature system is the methane weather cycle: rain falls out of the haze, gathers into rivulets on the beach, and returns to the sea as slow waves. The signature material is tholin haze and pebble shore: soft amber light, smooth dark liquid, frosted rounded ice stones stained orange along the waterline. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE SHORE IN AMBER LIGHT
- Open at knee height on the beach just above the pebbles: rounded ice stones fill the foreground, wet and glossy at the waterline and dusted with orange grains farther up.
- The methane sea fills the middle left, dark and glassy, its far shoreline lost in haze; one low wave is just beginning to curl and slide up the stones.
- On the right the capsule hangs under its parachute about 60 meters above the shallows, swinging gently, with an instrument boom and a sampling line trailing below it.
- Light comes from a broad pale coin high in the amber sky, diffused into a warm glow, so shadows are only soft dark pools under stones and the capsule. No menus, no title, no loading screen, no reveal.

#### THE METHANE SEA - SLOW WATER THAT IS NOT WATER
- The liquid is methane and ethane at 94 kelvin, about 450 kg per cubic meter, under a surface gravity of 1.35 m/s squared, so waves run slower and stand taller than on Earth.
- The surface is built from layered wavelets at several scales, each one rolling toward the shore in about 6 to 9 seconds and sliding far up the flat beach with a thin bright edge.
- Waves bend around two low spits of pebbles and leave curved foam lines that are really just bubbles of nitrogen; rain rings open across the sea in their own slower rhythm, a few hundred at once, each ring fading in about 4 seconds.
- The sea is almost black in the troughs and copper where it mirrors the sky, never bright blue and never opaque paint.

#### THE ORANGE SKY - HAZE AS ARCHITECTURE
- The haze is seven translucent shells with slightly different tints, from pale gold near the ground to deep burnt orange at the top, each drifting at its own speed.
- Light from the sun is scattered through the layers, so objects fade with distance in steps of orange, and the far headland is only a soft shadow on the haze.
- The ground is a real map: pebble beach at the waterline, damp sand, then dunes of dark organic sand with wind ripples and soft crests, and a wet mud plain where a river braids into the sea.

#### MOTION IN MANY SYSTEMS
- Waves roll in and break every 6 to 9 seconds; the swell changes every 40 seconds as wind strength drifts.
- Rain arrives in veils every 12 seconds and rings on the sea for 4 seconds each.
- Rivulets on the beach widen and braid continuously, and the river mouth pushes a pale silt plume into the sea over about 30 seconds.
- Haze layers slide past each other at 0.5 to 2 meters per second, with the highest layer fastest.
- The capsule descends at 5 m/s for the first minute, swinging once every 5 seconds and turning slowly under the parachute; the sun coin dims as one haze layer passes in front of it.

#### LIVING DETAIL AND SCALE
- The capsule tells the scale story: a copper-gold dish, a box of instruments, a dangling sampling tube, and a parachute stitched from panels that flutter and breathe in the wind.
- When the capsule touches the shallows it sends out a wide ring, settles, and floats at a slight tilt while its sampling line drifts.
- A single boot print in damp sand near the camera fills with methane as a wave retreats, so the viewer feels the size of a person on this shore.

#### CONTROLS AND CAMERAS
- Compact controls only: haze thickness, rain strength, wind, capsule descent time, and photo mode.
- Camera presets: beach hero, capsule chase, sea surface skimming the waves, dune overlook, river mouth and high orbit view of the orange limb.
- Orbit, pan and zoom work immediately with soft inertia; reset returns to the exact opening view on the beach.
- Scrubbing the capsule time moves it down its whole descent and back up without popping or restarting the weather.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- All 140,000 pebbles are one instanced mesh with per-instance colour and rotation; the sea is a single shader plane with wavelets in the normal detail, not thousands of meshes.
- Rain is one GPU particle system; haze layers are large translucent shells with soft noise, cheap to draw and blended back to front.
- LOD tiers: far draws the sea as a smooth tinted sheet and the beach as a merged strip, mid adds wavelets and pebbles, near adds wet gloss, ripples and bubbles.
- Pixel ratio is capped at 2. The quality selector cuts rain particles, pebble count and haze layers before it ever cuts wave motion or the orange haze material.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: the strangest beach in the solar system, wrapped in amber and oddly peaceful.
```

</details>

<a id="prompt-18"></a>

<details>
<summary><strong>18. Aurora from Low Orbit - The View from 400 Kilometers</strong></summary>

An aurora from 400 km, with green and red oxygen curtains over Earth's limb and a station truss in the foreground.

```text
Create a maximum-ambition Three.js orbital spectacle seen from 400 kilometers above Earth: a tall aurora curtain standing on the black curved limb of the planet, green at its base and violet-red at its crown, with a city-lit coast and a thunderstorm far below, and a station truss with a robotic arm crossing the near foreground. This must not be a green glow painted behind mountains, an aurora skybox, a photograph on a sphere, an Earth wrapped in blurry noise, or a screensaver ribbon. It is the view from a station window, and the light is the air itself, moving.

The goal is countable: three aurora curtains built from 1,800 shader ribbons carrying 90,000 streaks, a night side with 12,000 town lights and a moving terminator, and one storm cell flashing every few seconds. The signature system is the aurora: rays that stand along magnetic field lines, brighten at their feet, ripple sideways in waves, and fade from a green edge through yellow-green to a deep red top. The signature material is Earth's thin skin of air seen edge-on: a hard blue limb line fading to black, an olive airglow band beneath it, and a soft scattering glow where the sun grazes the horizon. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - A CURTAIN OF LIGHT OVER THE BLACK EDGE
- Open from just outside the station truss looking down at the limb: the planet's curved horizon runs across the lower half, a thin blue line at its edge, and the aurora stands above it from left to centre like a slow waterfall of light.
- The curtain leans with perspective and is made of vertical rays: dense green along its lower edge at about 110 km, pale yellow-green above, then fading through crimson into a deep red crown near 300 km.
- Right of centre the sunlit limb glows pale blue with the terminator cutting across it; left and below, the night side carries webs of amber city light along a coast and one storm cluster flashing white-blue inside a cloud deck.
- The foreground is the station: a lattice truss across the top right corner, a folded radiator, a docked capsule, and a long robotic arm with a camera at its tip, lit by sunlight on one side and blue Earthshine on the other. No menus, no title, no loading screen, no reveal.

#### THE AURORA - AIR AGLOW ALONG MAGNETIC LINES
- Each curtain is a set of flat ribbons aligned to the local magnetic field, so rays stand nearly vertical and converge gently toward the polar horizon.
- Colour is driven by altitude: green oxygen light at 557.7 nm low down, red oxygen light at 630.0 nm high up, and a thin violet-blue nitrogen fringe at 391.4 nm along the bright lower edge.
- Rays brighten at their feet in pulses 1 to 3 seconds long, and a brightness wave travels sideways along each curtain every 8 to 14 seconds, so the display looks like a flag in a slow wind.
- Curtains overlap and cross, weaving bright vertical ropes in the fold, then thinning into hanging rays; a faint red glow sits above them like a softer echo.

#### EARTH FROM 400 KILOMETERS - THE THIN HABITABLE LINE
- The limb is razor thin: a bright blue line from Rayleigh scattering, a dim olive airglow shell just above it, and a rise from blue to black within two degrees of arc.
- The night side carries city lights in chains along coasts and rivers, bright cores fading into scattered dots inland, with a few offshore platforms and shipping lanes.
- Ocean shows moonlit texture, cloud systems turn in visible swirls, and the terminator is a soft red-brown band where sunset is happening right now.
- The storm cell flashes white-blue from inside its cloud deck and fades over half a second; a tiny satellite crosses the lower limb with one quick point of sunlight.

#### MOTION IN MANY SYSTEMS
- The aurora pulses at its feet every 1 to 3 seconds and sends a sideways bright wave along each curtain every 8 to 14 seconds.
- Earth turns under the station at 7.66 km/s, so the terminator and city grids slide through the frame in about 45 seconds.
- The station drifts forward, and the robotic arm slowly changes its pose over 60 seconds while its camera tracks the aurora.
- Cloud systems churn in 30 second cycles, storm flashes fire every 3 to 5 seconds, airglow pulses on a 20 second cycle, and a faint meteor crosses every 15 seconds.
- Sun glint sweeps across the ocean as the view turns, sliding through the cloud gaps.

#### LIVING DETAIL AND SCALE
- The station is the witness: the arm camera follows the aurora, a status light blinks on the truss, and a docked capsule shows hand rails and stitched insulation blankets.
- Experiment boxes and cable bundles on the nearest truss are readable at close range, tiny against the planet below.
- The aurora reaches 300 km, only about 40 times higher than the station, yet it spans half the sky, which shows how thin the air really is.

#### CONTROLS AND CAMERAS
- Compact controls only: aurora activity, solar wind strength that pushes the curtain toward the equator, terminator position, station drift, and photo mode.
- Camera presets: truss hero, inside the curtain, limb at 120 km, night city view, polar oval from above and the arm camera.
- Orbit, pan and zoom work immediately with soft inertia; reset returns to the exact opening view along the truss.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Aurora ribbons are merged geometry driven in the vertex shader with layered noise for ray structure; 90,000 streaks are GPU points, never separate meshes.
- Earth is one sphere with a day-night shader blending city lights, clouds, ocean gloss and the scattering limb; airglow is one thin shell.
- LOD tiers: far draws three simplified curtains and one scattering shell, mid adds rays and city clusters, near adds ray detail and the nitrogen fringe.
- Pixel ratio is capped at 2. The quality selector cuts streaks, city clusters, cloud noise octaves and storm detail before it ever cuts aurora colour layering or the thin blue limb.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: the oldest light show on Earth, seen from the one place quiet enough to hear it.
```

</details>

<a id="prompt-19"></a>

<details>
<summary><strong>19. Kilonova - The Forge of Gold</strong></summary>

A neutron star merger, with the inspiral, a composition-coloured kilonova shell, a jet and an honest timeline.

```text
Create a maximum-ambition Three.js cosmic collision of two neutron stars: two city-sized spheres of nuclear matter spiralling together at a third of the speed of light, tearing off spiral arms of glowing ejecta, then flashing into a fireball whose expanding shell burns blue inside and deep red outside while a narrow jet punches out of it. This must not be two glowing balls bumping together, a generic supernova, an orange explosion sprite, a flat shockwave ring, or a dull grey debris cloud. It is a kilonova: the event that made most of the gold in the viewer's hand.

The goal is countable: two stellar cores of about 24 km across, 120,000 instanced ejecta knots, 2 billion implied particles in the shader shells, and a jet of 30,000 streaks. The signature system is the inspiral: two spheres orbiting ever faster, stretching into teardrops, shedding spiral arms, then merging, all on a timeline the viewer can scrub. The signature material is r-process fire: a translucent shell whose colour is a composition map, blue-violet where light nuclei form and crimson where heavy lanthanide-rich matter glows, laced with filaments and glints of newly forged gold. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - TWO STARS FALLING TOGETHER
- Open on the inspiral about 1.5 seconds before merger, in deep space: two blinding white-blue spheres, each the size of a small city, circling a common centre while their surfaces stretch into bulging teardrops.
- Long tidal arms spiral out from the inner edges and trail behind the orbit, the leading arm violet-blue, the trailing arm red-orange, each as wide as the stars themselves.
- The background star field is warped into faint concentric arcs around the pair, and the edge of a far spiral galaxy hangs in the upper left.
- Light comes from the two stars themselves, hard and blue-white, throwing long shadows through the ejecta arms. No menus, no title, no loading screen, no reveal.

#### THE INSPIRAL - SPACETIME LIKE A STRUCK BELL
- The cores follow a real shrinking orbit: starting about 400 km apart with a period near 2 milliseconds, they reach contact in about 1.5 seconds of physical time, shown in slow motion.
- Each core is a magnetised fluid sphere: white-hot polar caps, darker magnetic scars, a tide raised by its partner, and a bright neck of matter bridging across at contact.
- Gravitational waves are shown honestly as a faint rippling distortion of the star field and background galaxy, never as sound or a light show.
- Just before contact the inner edges shear off two long spiral arms, each built from about 60,000 instanced knots that follow the orbital flow and stretch as the orbit tightens.

#### THE KILONOVA SHELL - A PERIODIC TABLE IN FIRE
- At contact the pair flashes for a heartbeat, then collapses into one wobbling highly magnetised remnant, a lumpy bright core inside a hot torus.
- The shell expands as nested translucent layers: an inner blue-white shell of the lightest freshly made nuclei, a middle violet-pink shell, and a thick outer crimson shell rich in lanthanides, whose dense atoms soak up blue light and glow red.
- Filaments and clumps ride the shell like smoke in a wind tunnel, and 120,000 amber-gold sparks inside the ejecta mark where gold and platinum capture neutrons and freeze in.
- A narrow jet of 30,000 streaks bursts from the poles about a second after the flash and punches through the red shell; an overlay tints every knot by element group, blue for light r-process nuclei, red for lanthanides, gold for precious metals.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Real values: each star has about 1.4 solar masses in a sphere roughly 24 km across, and the inspiral speeds up because gravitational waves carry away orbital energy.
- Ejecta leaves at 0.1 to 0.3 times the speed of light, and the total heavy-element output is several Earth masses, including gold and platinum.
- Time is compressed: the shell expands over tens of minutes on screen while a readout counts real seconds to days. Sizes are magnified so both cores stay visible, while the ratio of core size to orbit stays true; colours come from a simplified blackbody and composition map.

#### MOTION IN MANY SYSTEMS
- The cores orbit once every 1.2 seconds at the start and accelerate to a blur at contact; the background star field ripples every orbital cycle.
- Spiral arms stream outward and wind tighter continuously, with knots drifting, colliding and glowing as they compress.
- After the merge the shell layers expand at different speeds, the blue layer racing ahead and the red layer lagging, so the colour pattern changes over 60 seconds.
- The jet flickers as it breaks out, the remnant wobbles every 0.5 seconds, and gold sparks twinkle inside the red shell.
- A long tidal tail of 40,000 knots unspools across the frame over 90 seconds.

#### LIVING DETAIL AND SCALE
- A scale readout, off by default, shows the 24 km cores against a 100 km line and notes that the whole violent event would fit inside a single mountain.
- Gold sparks carry short trails so each reads as an individual grain, and a readout counts the Earth masses of gold formed as the shell expands.
- The same readout names the gold in a wedding ring and the gold in the fireball side by side, so the viewer holds the scale in one thought.

#### CONTROLS AND CAMERAS
- Compact controls only: time around the merger, from 1.5 seconds before to 7 days after on a smart timeline, jet on or off, composition view, scale readout, and photo mode.
- Camera presets: inspiral hero, orbital plane skimming the tidal arms, merger close-up, shell flythrough inside the blue layer, jet chase from the pole and a distant wide view.
- Orbit, pan and zoom work immediately with soft inertia; reset returns to the exact opening inspiral view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Ejecta knots are one instanced mesh animated in the vertex shader from seeded orbital parameters; the shell is three translucent shader spheres with flow noise.
- The star field ripple is a vertex-shader distortion on one point cloud, driven by the current orbital frequency, and costs almost nothing.
- LOD tiers: far draws the shell as pure shader spheres, mid adds 120,000 knots, near adds filaments and gold trails inside the shell.
- Pixel ratio is capped at 2. The quality selector cuts knot counts, filament octaves and star field density before it ever cuts the composition colour bands or the inspiral motion.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: the violent birth of half the periodic table, close enough to feel in your teeth.
```

</details>

## Honest Physics Simulations

<a id="prompt-20"></a>

<details>
<summary><strong>20. Time Dilation and Gravitational Redshift - The Clock at the Bottom of the Well</strong></summary>

Two clocks at different depths of a neutron star gravity well, joined by a pulse train stretched by redshift.

```text
Create a maximum-ambition Three.js physics simulation of gravitational time dilation and redshift at a neutron star: a 12 km sphere of 1.4 solar masses with one clock in a close circular orbit and one clock far out in flat space, joined by a pulse train climbing out of the gravity well. This must not be a ticking clock video, a coloured fog that stands in for relativity, a slow-motion effect with no numbers, or a text-only explainer. Every pulse that reaches the far clock is visibly redder, later and farther apart than the one before it, and every readout is computed live from the radius the viewer sets.

The countable goal is 96 pulses in flight, 12 marker buoys, 48 crust hot spots and two clocks whose hands and digits disagree by exactly what the formula predicts. Build it with shader-driven rings, instanced markers and merged geometry, driven by the compactness ratio r_s / r. Protect the pulse train and its stretch, and the honest readout panel between the clocks.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - TWO CLOCKS, ONE WELL
- Open on a three-quarter view: the blue-white neutron star sits left of centre with a cracked glowing crust, clock A close in orbit leaving a thin trail.
- Clock B floats large in the right foreground, second hand sweeping; between them 96 pulse rings climb, each redder and wider than the one below.
- Light comes only from the star, hard and blue-white, with a faint lensed halo around its limb.
- Edges hold the star field, the orbit threading behind the halo, and the first pulses reaching clock B. No menu, title, loading screen or reveal.

#### THE SIGNATURE SYSTEM - THE PULSE TRAIN THAT CLIMBS
- Clock A emits one ring per tick; each leaves the well thin and blue-white and reaches clock B wide and red-orange.
- Each ring carries 24 wavefront marks around its rim; the gap between marks grows as it climbs, so stretch is visible before any number changes.
- Rings leave at a fixed proper interval and arrive at a longer one, so the ladder visibly thins with height.
- A ruler beside clock B shows the arrival gaps of the last ten pulses in microseconds; a ghost track shows the zero-gravity path.

#### THE SIGNATURE MATERIAL - LIGHT WITH A STRETCH MARK
- Ring colour maps from a blackbody curve scaled by the redshift factor, blue-white at the star and deep red-orange far away; no rainbow ramp.
- The star has cracked plates, dull red seams, a soft atmosphere glow and relief exaggerated eight times, labelled as such.
- The clocks are worn steel wristwatches with scratched crystals, separate second hands and digital strips showing proper time.
- The readout panel matches the pulse blue and orange, with large numbers, units and the formula in plain words. Space holds 4,000 dim stars.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Constants: G = 6.674e-11, c = 2.998e8 m/s, M = 1.4 solar masses = 2.785e30 kg, so r_s = 2GM/c^2 = 2.95 km and the 12 km star sits at 4.07 r_s.
- A hovering clock at radius r redshifts pulses by 1 + z = 1 / sqrt(1 - r_s / r). At the surface z = 0.152, so one hour there equals about 1 hour 9 minutes 8 seconds far away.
- A circular orbit obeys 1 + z = 1 / sqrt(1 - 3GM/(r c^2)) = 1 / sqrt(1 - 1.5 r_s / r), valid only above 1.5 r_s and outside the star; the slider is clamped at 12 km for that reason.
- At r = 5 r_s = 14.76 km, 1 + z = 1.195, so one hour on the orbiting clock equals about 1 hour 11 minutes 43 seconds on the far clock; the gap between the two proper-time strips grows without resetting.
- Real anchor: GPS clocks gain about 38 microseconds per day net (45.9 from gravity minus 7.2 from speed). Scaled for viewing: pulse speed is slowed by the on-screen factor; ratios, stretch and arrival spacing are exact.

#### MOTION IN MANY SYSTEMS
- Pulse rings leave every 1.2 seconds of displayed time and climb for about 9 seconds, visibly slowing near the star.
- Clock hands and digits tick apart; clock A completes an orbit every 14 seconds, trailing 48 faded ghost positions.
- The crust rotates once every 40 seconds while hot spots brighten on a 3 second cycle.
- The lensed halo shimmers and infalling debris streaks toward the star on 6 second arcs.
- The arrival-gap ruler redraws after every pulse, its trend line creeping upward as the radius shrinks.

#### LIVING DETAIL AND SCALE
- A tiny maintenance drone circles the star every 20 seconds, its beacon showing how small the clocks are.
- A plain-words line updates as a sentence: your hour here equals 1 hour 11 minutes 43 seconds out there.
- A strip of tape with a hand-written label sits on each clock case, readable in the close-up presets.

#### CONTROLS AND CAMERAS
- Strict controls only: orbit radius r from 12 to 60 km, tick rate of clock A, slow-motion factor, and readout mode in seconds or hours.
- Camera presets: two-clock hero; orbital chase; surface hover; pulse ladder ride; far-clock close-up; edge-on lensing.
- Orbit, pan and zoom work immediately with soft inertia; reset returns to the exact opening frame with slider and clocks restored.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Rings are pooled at 96 and drawn as one instanced mesh with a custom shader; wavefront marks are merged; crust plates are instanced with distance LOD.
- devicePixelRatio is clamped to 2; the lensing halo is one screen-space shader pass and the star field is one static point cloud.
- A quality selector cuts buoys, crust plates, stars and ring segments before ever cutting the pulse train, the redshift mapping or the readouts.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: you watch one hour split into two different hours, and you believe both clocks.
```

</details>

<a id="prompt-21"></a>

<details>
<summary><strong>21. Special Relativity - Flying Through the Stars at 0.99c</strong></summary>

Aberration and Doppler shift on a 20,000-star sky as the ship nears light speed, with live factors and readouts.

```text
Create a maximum-ambition Three.js physics simulation of near light speed flight: a ship accelerating through a sky of 20,000 real-temperature stars, where aberration packs the stars into a forward cone and Doppler shift turns the sky blue ahead and blood red behind. This must not be a star-streak screensaver, a tunnel of white lines, a colour filter over a static sky or a warp-speed movie effect. Every star is one fixed point on the celestial sphere whose apparent direction, temperature and brightness are recomputed from the ship's speed on every frame.

The countable goal is 20,000 stars, each with its own rest-frame temperature and all transformed by the same aberration and Doppler formulas, plus one Earth departure that flattens and blueshifts as the ship pulls away. Build it as one GPU point shader that takes the star list and a beta uniform, so the whole sky recomputes in a single draw call. Protect two things above all: the forward star cone and the honest blackbody colour shift, measured by live readouts.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE SKY ON FIRE AHEAD
- Open just after departure: Earth small and blue behind and below the ship, the full sky scattered evenly, 20,000 stars of mixed colours and a faint Milky Way band.
- In the centre foreground the ship is a slim needle with dark ceramic hull, nose pointed at a small yellow destination star, lit by starlight and a hard blue-white engine bell.
- The full sky fills every edge, with a small instrument cluster at lower left. No menu, title, loading screen or reveal; the engine is lit and the beta slider is live.

#### THE SIGNATURE SYSTEM - THE ABERRATED SKY
- Each star is stored as a unit direction and a rest-frame temperature; the shader transforms both from the current beta, never moving a camera.
- As beta rises, side stars slide toward the nose and the rear sky empties into a dark cone behind.
- Forward stars brighten and shift blue-white; rear stars dim, drop toward deep red and fade.
- A celestial sphere inset shows the rest-frame sky beside the live sky, with labelled stars sliding from rest positions to apparent ones. A thin cone overlay marks how far the 90 degree circle has been squeezed.

#### THE SIGNATURE MATERIAL - STARLIGHT WITH A TEMPERATURE
- Every star's colour comes from a blackbody fit in the shader using its shifted temperature, so blue giants, Sun-like stars and orange dwarfs all shift consistently.
- The hull uses dark ceramic panels, thermal foil and ribbed radiators, with a live sheen that brightens as forward starlight blueshifts.
- Earth is a procedural sphere of continents, cloud and ocean, its thin blue atmosphere rim brightening and blueshifting as beta grows.
- Readouts are physical instruments: a beta dial, a gamma bar and two colour-matched chips labelled AHEAD and BEHIND with factor and peak wavelength in nanometres.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Measure the rest-frame angle theta from the forward direction. The apparent angle theta' obeys cos theta' = (cos theta + beta) / (1 + beta cos theta); at beta = 0.99 a star at 90 degrees appears about 8.1 degrees from the nose.
- The Doppler factor is D = gamma (1 + beta cos theta), with gamma = 1 / sqrt(1 - beta^2). Observed temperature is T_obs = D T_rest and observed bolometric brightness scales as D^4.
- At beta = 0.99, gamma = 7.089; a 5,800 K star directly ahead appears at about 81,900 K, while a star behind drops to about 411 K and dims to infrared.
- The beta slider runs from 0 to 0.999c with a fine-tune mode below 0.5c; readouts show beta, gamma, D ahead, D behind and peak wavelength ahead and behind.
- Separate toggles for aberration and Doppler let the viewer compare each false, non-relativistic sky with the true one. Scaled for viewing: star sizes are enlarged and the destination star sits closer for framing; directions, factors and colours are exact.

#### MOTION IN MANY SYSTEMS
- Stars slide across the sky whenever beta changes, trailing fast streaks only during acceleration and standing still at constant speed.
- The engine pulses on a 1.5 second cycle, with a brighter ignition band during acceleration and a steady glow at cruise.
- The beta needle and gamma bar ease toward new values over half a second so the change reads as motion.
- Earth drifts aft and shrinks on a 30 second timeline while clouds turn and the atmosphere rim shifts colour.
- Attitude thrusters puff every 7 seconds, rolling the hull and tilting the forward cone against the stars.

#### LIVING DETAIL AND SCALE
- Two mission clocks sit on the hull: proper time elapsed and time back on Earth, with the gap growing as beta rises.
- Hand-written checklists and a photo card are taped inside the cockpit window, visible in the flight deck preset.
- A tiny destination marker ahead carries a distance readout that falls in light years as the journey runs.

#### CONTROLS AND CAMERAS
- Strict controls only: beta slider from 0 to 0.999c, aberration toggle, Doppler toggle, and a fly or brake switch that changes beta smoothly at constant proper acceleration.
- Camera presets: cockpit forward; side window; chase; celestial inset; Earth departure; wide sky from above the ship.
- Orbit, pan and zoom work immediately; reset returns to the exact opening view at low beta with Earth behind and sliders restored.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- All 20,000 stars are one point cloud drawn by a single shader that takes beta as a uniform, with no per-frame CPU transform of star positions.
- LOD tiers cut star count and point size at distance; devicePixelRatio is clamped to 2; blackbody colour is a cheap vertex shader fit; Earth is one low-poly sphere.
- A quality selector cuts star count, Earth detail and trail effects before ever cutting aberration, Doppler colour or the readouts.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: you feel the sky itself turn into a spotlight as the stars flee behind you.
```

</details>

<a id="prompt-22"></a>

<details>
<summary><strong>22. Cosmic Expansion and Structure Formation - The Grid That Stretches and the Web That Forms</strong></summary>

Cosmic expansion on a stretching comoving grid, with a light wave that redshifts as 1 / a and a web that forms by gravity.

```text
Create a maximum-ambition Three.js simulation of cosmic expansion and structure formation: one 13.8 billion year timeline that opens on a glowing fog of plasma and ends on a living cosmic web of galaxy filaments, with a stretching comoving grid and a light wave pulled long as space grows. This must not be a fireworks explosion in a black box, a static galaxy wallpaper, a big bang fireball with a centre, or galaxies flying apart with no explanation of what is expanding. The grid stretches, galaxies ride the grid, and bound halos stop stretching once gravity wins.

The countable goal is 60,000 particles that start almost smooth and end in thousands of halos and filaments, plus 2,000 tracer galaxies and one light wave tied to the scale factor. Build it with a particle-mesh gravity solver, instanced halos and shader-driven points. Protect two things above all: the expanding grid with its tracer galaxies, and the honest growth of structure from tiny ripples.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE WEB AND ITS GRID
- Open at cosmic time today: a cube of space one billion light years on a side, filled edge to edge with a pale violet and gold web of filaments, dense nodes and dark voids.
- A faint cyan comoving grid marks fixed coordinates, with warm white tracer galaxies in dense regions; one light wave, a ribbon with sixteen crests, crosses toward a glass detector at the right wall, already stretched and deep red.
- Light comes from galaxies and nodes, with a cool rim on the box edge. No menu, title, loading screen or reveal; the web is formed and the scrubber sits at today.

#### THE SIGNATURE SYSTEM - THE GRID THAT STRETCHES
- The grid is a real comoving lattice: every dot, line and tracer galaxy tracks the scale factor a, so the box grows uniformly while each galaxy keeps its grid coordinate.
- Two galaxies joined by a bright elastic thread show Hubble flow: the thread lengthens as a grows, with separation and recession speed printed beside it; bound halos carry a lock ring that stops expanding once gravity wins.
- A light wave emitted at the left wall stretches in wavelength in proportion to 1 / a while in flight, its colour sliding from blue through yellow to red.
- An expansion toggle freezes the grid so particles feel gravity alone, showing how much of the web came from gravity rather than stretching.

#### THE SIGNATURE MATERIAL - GAS, DARK MATTER AND STARLIGHT
- The web is drawn from particles: dim blue-violet points for dark matter, warm cream points for gas, and merged glowing sprites for the brightest nodes.
- The early universe is a dense orange-white plasma fog with soft mottling, cooling to deep red and then black as it expands.
- Tracer galaxies are instanced sprites with a bright core and soft halo, with a slight colour spread from blue-white to amber.
- The light wave is a translucent ribbon with bright crest beads and a thin white trail. The grid is thin and glassy, brighter on the box edges, so it reads as a frame and never competes with the web.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Expansion follows the scale factor a: separations grow in proportion to a, and light in flight redshifts as 1 + z = 1 / a. Today a = 1; at a = 0.5 the redshift is z = 1 and the wave is half as long as emitted.
- Recession follows Hubble's law v = H0 d with H0 about 70 km/s per Mpc; at 100 Mpc the thread reads about 7,000 km/s, updating live as a grows.
- The timeline labels real ages: 380,000 years for the cosmic microwave background (z about 1,100), a few hundred million years for the first stars, and 13.8 billion years for today.
- Expansion has no centre and no edge: the grid stretches everywhere at once. Structure grows in a particle-mesh solver on a 64-cubed periodic grid, starting from a Gaussian density field with roughly 1 part in 100,000 contrast, and bound halos detach from the Hubble flow once self-gravity wins.
- Scaled for viewing: the box is one billion light years on a side, particle masses are exaggerated, and times before 380,000 years and after today are a short schematic fade, clearly labelled.

#### MOTION IN MANY SYSTEMS
- Particles stream along filaments toward nodes over the timeline, fastest near the end.
- The grid expands smoothly, each cell growing a few percent per second while scrubbing at normal speed.
- The light wave crosses the box on a 12 second loop, stretching and reddening continuously in flight.
- Tracer galaxies rotate slowly with their halos and twinkle on staggered 2 to 5 second periods.
- The Hubble thread pulses on a 3 second cycle while its length label counts upward, and the plasma mottling shimmers before cooling.

#### LIVING DETAIL AND SCALE
- A small inset shows one galaxy pair with a scale bar in billions of light years, so the box never feels like a desk toy.
- One labelled node stands in for a Coma-like cluster at 100 Mpc, with its name and distance on a small tag.
- The detector dish shows the received wavelength and redshift, and a caption strip names the era at the scrub position: plasma, dark ages, first stars, galaxy assembly, today.

#### CONTROLS AND CAMERAS
- Strict controls only: cosmic time scrubber, expansion toggle, light-wave toggle, grid visibility, and a colour mode (dark matter, gas or combined).
- Camera presets: wide box hero; follow the light wave; inside a filament; close on one halo; top-down grid; edge-on light cone.
- Orbit, pan and zoom work immediately; reset returns to the exact opening frame at today with scrubber, toggles and camera restored. Scrubbing backward restores earlier structure exactly from stored snapshots.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Structure is precomputed into about 40 snapshots and played back with smooth interpolation, so scrubbing costs no physics solve.
- Particles are one instanced point cloud with a shader for size and colour; grid lines are merged; halos use instanced sprites with distance LOD.
- devicePixelRatio is clamped to 2; a quality selector cuts particle count, grid resolution (32 cubed at low) and snapshot count before ever cutting the expanding grid, the light wave or the redshift readout.
- Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: you see the universe grow without a centre, and gravity turning smooth fog into a web.
```

</details>

<a id="prompt-23"></a>

<details>
<summary><strong>23. Gravitational Lensing - Light Bends Around Mass</strong></summary>

A working gravitational lens with traced light rays and Einstein rings, plus a Schwarzschild black hole mode.

```text
Create a maximum-ambition Three.js gravitational lensing observatory: a massive galaxy cluster bending a spiral galaxy behind it into arcs, Einstein rings and mirrored images, with a black hole mode that traces light along real bent paths through the Schwarzschild metric. This must not be a painted halo, a static ring thumbnail, a swirling glass-ball shader or a diagram with no light rays. It is a working lens where every arc and ring moves the instant the source behind it moves.

The goal is countable and honest: 12,000 source knots reprojected every frame through the lens equation, 500 instanced cluster galaxies, 60 drawn light paths from source to eye, and live readouts for Einstein radius, deflection angle, magnification and image count. Use a screen-space lens shader driven by the real deflection law, instancing for cluster members, LOD for the deep field and GPU particles for pulses on the rays. The signature system is the light path tracer; the signature material is cold deep-field space threaded with warm cluster glow. Protect both above all.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE RING THAT IS A GALAXY
- Open looking straight down the line of sight: a golden elliptical cluster rules the centre, a thin blue Einstein ring wraps its core, and two long mirrored arcs of the same background spiral face each other across it, the source only slightly off axis.
- Sixty hair-thin light paths sweep in from the upper left, kink at the cluster plane and arrive at the camera, each carrying a slow pulse of light.
- The edges fill with faint deep-field galaxies and a few spiked foreground stars, never with nebula fog.
- A slim readout shows Einstein radius, deflection angle, magnification and image count as live numbers. No menu, title screen, loading screen or reveal; the lens already bends light on frame one.

#### THE LIGHT PATH TRACER - SIGNATURE SYSTEM
- Cluster mode uses the thin-lens approximation: a ray crossing the lens plane at impact parameter b is kicked by alpha = 4 G M(b) / (c^2 b) for a stated mass profile, and the readout names the approximation.
- Black hole mode switches to the Schwarzschild metric: integrate null geodesics with d^2u/dphi^2 + u = 3 M u^2 (u = 1/r, G = c = 1, M = G M_bh / c^2) with RK4, which places the photon ring at 3 M and the shadow edge at 3 sqrt(3) M by itself.
- The screen-space shader applies the same deflection per pixel, so the whole background galaxy lenses as one object, not only the drawn rays.
- Rays are 3D polylines from source to lens plane to eye; instanced glowing dots ride them at slowed light speed, and arrival order shows the time delay between images.
- The alignment slider slides the source across the caustic: arcs stretch, merge into a full ring on perfect alignment, then break and swap sides while per-image magnification, total magnification and the light-travel delay update in the readout.

#### THE LENS AND THE DEEP FIELD - SIGNATURE MATERIAL
- Cluster: 500 instanced ellipticals and lenticulars with varied ellipticity, size and warm colour, a brightest cluster galaxy with a merged halo at the core, and a soft intracluster glow brightening toward the centre.
- Source: a two-arm spiral with blue star knots and a bright nucleus, so the same object is recognizable in every mirrored image.
- Unlensed sky: the identical scene with the lens off, so the viewer sees exactly what lensing added.
- Black hole backdrop: a dense star field and a thin accretion glow, so the shadow, photon ring and bent stars read clearly. The palette is cold blue-black distance and warm old starlight, with no invented purple nebula.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Thin-lens deflection alpha = 4 G M / (c^2 b): about 40 arcseconds for a 10^15 solar mass cluster at a 1 Mpc impact parameter.
- Einstein radius theta_E = sqrt(4 G M D_ls / (c^2 D_l D_s)): for 10^15 solar masses at redshift 0.5 lensing a source at redshift 2, with angular diameter distances D_l = 1280 Mpc, D_s = 1780 Mpc and D_ls = 1040 Mpc, it is about 60 arcseconds, and the readout shows the computed value.
- Black hole: horizon r_s = 2 G M / c^2, photon sphere at 1.5 r_s, shadow radius 3 sqrt(3) G M / c^2 = 2.598 r_s. For 10^9 solar masses r_s is about 3 billion km, roughly 20 AU, and the mass slider shows it live.
- Gravitational redshift of gas near the hole: sqrt(1 - r_s / r), shown as a number as the camera approaches the horizon.
- Real angles are tiny, so the view stretches them for the eye while the readout reports true arcseconds; light pulses are slowed by many orders of magnitude and the cluster is compressed in depth. Everything else is computed from the formulas above.

#### MOTION IN MANY SYSTEMS
- The source drifts across the caustic on a 40 second pass and every image responds on that beat.
- Photon pulses travel each ray in 2 to 4 seconds, slower on longer paths so delays show.
- Cluster members orbit the core in 60 to 120 seconds with gentle jitter.
- Foreground stars twinkle on 3 to 7 second cycles while arcs shimmer as source knots cross the lens.
- In black hole mode the accretion glow flickers and bent background stars crawl as the camera orbits.

#### LIVING DETAIL AND SCALE
- A scale bar switches between arcseconds on the sky and AU at the black hole horizon, so the numbers stay meaningful.
- A distance card shows lens redshift 0.5 and source redshift 2 with lookback times.
- A faint inset sky map marks the source against the lens centre, and one bright cluster star is a landmark while all images slide.

#### CONTROLS AND CAMERAS
- Five strict controls: source alignment, lens mass, show light paths, lens on or off, and mode (cluster with thin lens, black hole with Schwarzschild geodesics).
- Camera presets: ring hero, arc pair, black hole shadow close-up, photon ring macro, cluster wide field, unlensed comparison. Orbit, pan and zoom are live with tuned inertia; one reset returns to the exact opening view with default slider values.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- The screen-space lens shader handles the whole sky; rays are line geometry with instanced pulses; cluster members are instanced with LOD into billboards; the deep field is one instanced layer.
- The black hole integrator runs at fixed substeps per frame and reuses paths while the camera is still.
- The quality selector lowers deep-field count, pulses and geodesic steps before it ever lowers lens accuracy or defocuses the ring.
- Target 55 FPS on a modern laptop, devicePixelRatio clamped to 2, no console errors.

Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: the universe caught bending its own light, and the numbers to prove it.
```

</details>

<a id="prompt-24"></a>

<details>
<summary><strong>24. Three-Body Problem - The Figure-Eight Dance and Its Breaking</strong></summary>

A live three-body integrator: the figure-eight orbit, exact presets and a nudge that breaks it into chaos.

```text
Create a maximum-ambition Three.js three-body observatory: three equal stars locked in a figure-eight dance across a dark orbital plane, drawn in real time by honest numerical integration, and ready to break into chaos the moment you nudge one of them. This must not be an animated fake orbit, a looping keyframe path, a particle swirl, or a textbook diagram with spheres on rails. It is a running N-body experiment where the solution is earned step by step, and the viewer watches order collapse.

The goal is countable and verifiable: 3 gravitating bodies, 3,000 massless test particles mapping the field, 3 glowing ribbon trails of up to 5,000 segments each, and live readouts for total energy, energy drift, closest approach and simulation time. Use fixed-step RK4 integration decoupled from frame rate, instanced points for test particles, GPU line ribbons for trails, and a faint ghost ribbon of the unperturbed orbit. The signature system is the live integrator; the signature material is molten gold-white ribbon light against cold navy space. Protect both above all.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THREE STARS WRITING ONE CURVE
- Open looking straight down on the orbital plane at the completed figure-eight: three blazing stars spaced along one clean lemniscate, each trailing a luminous ribbon that already covers most of the loop.
- A faint white ghost of the perfect orbit lies underneath, and 3,000 dust-bright test particles trace the valleys and hills of the field around them.
- Light comes from the stars themselves, warm cores with soft coronas, against a dark navy plane with a restrained radial grid in AU.
- A compact readout shows energy drift, closest approach in AU, speed in km/s and simulation time in years. No menu, title screen, loading screen or reveal; the dance is already in motion.

#### THE INTEGRATOR - SIGNATURE SYSTEM
- Units: solar masses, AU and years, with G = 4 pi^2. Each body feels a_i = sum G m_j (r_j - r_i) / |r_j - r_i|^3.
- Integrate live with a fixed small step (RK4 default, velocity Verlet for long runs) and enough substeps per frame that the result does not depend on frame rate.
- Figure-eight preset uses the Chenciner-Montgomery state (G = 1, m = 1): bodies at (0.97000436, -0.24308753), (-0.97000436, 0.24308753) and (0, 0), velocities (0.46620369, 0.43236573), (0.46620369, 0.43236573) and (-0.93240737, -0.86473146), period 6.3259. Load it exactly; never tune it by eye.
- Lagrange preset: three equal masses on an equilateral triangle in circular motion with omega^2 = 3 G m / a^3 and exact circular velocities.
- Pythagorean preset (Burrau): masses 3, 4 and 5 at rest on a 3-4-5 right triangle, the classic chaos benchmark that ends with an ejection.
- A hierarchical binary plus distant third, and a slingshot close encounter, complete the presets.

#### THE TRAILS AND THE FIELD - SIGNATURE MATERIAL
- Trails are ribbons, not lines: tapered triangle strips with a hot white core, cooling gold edges and brightness fading with age over 5,000 segments.
- A thin white ghost ribbon shows the unperturbed figure-eight, so the first deviation grows visibly beside the real path.
- Test particles are instanced points released in a disc of 3,000, pulled by the three bodies, leaving faint persistent trails that show where matter is ejected and where it is captured.
- A restrained 1 AU grid and distance rings around the barycentre give scale; star material is a white-gold core, a soft corona and subtle bloom that never hides the ribbon geometry.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Newtonian gravity only: a_i = sum G m_j (r_j - r_i) / |r_j - r_i|^3 with G = 4 pi^2 AU^3 / (solar mass * yr^2); masses in solar masses, distances in AU, time in years.
- Energy E = sum 1/2 m v^2 - sum G m_i m_j / r_ij is checked every frame; the drift readout |dE / E| since reset must stay under 0.01 percent per orbit at default accuracy, and coarse steps make it grow visibly.
- The figure-eight is real but unstable: the perturbation slider applies 10^-9 to 10^-2, and breakup time grows only logarithmically with nudge size, so tiny pushes survive many orbits while larger ones ruin the pattern within one.
- The figure-eight state above has zero total angular momentum and energy about -1.3027 in G = 1, m = 1 units; show the scaled values and the unit conversion.
- The equal-mass Lagrange triangle is an exact solution and holds until perturbed; say so in the readout rather than claiming more.
- Collisions are softened at very small separations and marked in the readout. No relativistic effects are added: these speeds are far below light speed, and the scene does not pretend otherwise.

#### MOTION IN MANY SYSTEMS
- Bodies move at their integrated rate, with the time-speed slider spanning 0.1 to 10 orbits per minute.
- Ribbons gain one segment every integration window and fade with age.
- Test particles stream and slingshot under the same equations every frame.
- A held perturbation bends the orbit continuously in real time.
- Readout numbers tick with the clock, the energy sparkline plots live, and the grid rings pulse at each closest approach.

#### LIVING DETAIL AND SCALE
- A 1 AU bar anchors scale, and speeds convert to km/s against Earth's orbital speed of 29.8 km/s.
- Ghost markers show where each body would sit in the unperturbed figure-eight, so deviation is visible in space too.
- The closest-approach line flashes between the two nearest bodies and prints their separation in AU.
- A body with positive energy relative to the barycentre is tagged "ejected" with its escape speed.

#### CONTROLS AND CAMERAS
- Five strict controls: preset (figure-eight, Lagrange triangle, Pythagorean, binary plus third, close encounter), time speed, integration accuracy in steps per orbit, perturbation, and trail length.
- Camera presets: top-down figure-eight, barycentre orbit, chase behind one body, trail macro at a crossing, ejection view, wide field. Orbit, pan and zoom are live; reset restores the opening preset, clears perturbation and drift, and returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- The integrator runs in fixed substeps per frame; trails use ring buffers updated on the GPU; 3,000 test particles share instanced buffers; the ghost orbit is one static ribbon.
- The quality selector cuts particle count, trail length and ribbon resolution before it ever reduces integrator accuracy at defaults or hides the trails.
- Target 60 FPS on a modern laptop, devicePixelRatio clamped to 2, no console errors.

Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: perfect order, one whisper away from chaos, and you can see the whisper grow.
```

</details>

<a id="prompt-25"></a>

<details>
<summary><strong>25. Stellar Nucleosynthesis - The Periodic Table Inside a Star</strong></summary>

The onion shells of a massive star, with Gamow fusion, real burning stages and an iron core that collapses.

```text
Create a maximum-ambition Three.js stellar furnace: a massive star cut open like an architectural section to show the onion of burning shells inside it, from the hydrogen envelope down to a blinding iron core, with every shell alive, fusing and shrinking as the star runs out of time. This must not be a labelled diagram of coloured rings, a static cutaway model, a lava ball with stripes, or a particle toy that ignores the physics. It is a star living out its whole life on a visible timeline, honest about what burns where and why it must stop.

The goal is countable and legible: 8 burning shells in exact order, 40,000 GPU particles flashing as fusion events inside the shells, 600 convective cells rolling in the envelope, and live readouts for central temperature, shell burning temperature, Gamow peak energy, binding energy per nucleon at the burning product, and time remaining in the stage. Use a shader-driven cutaway with per-shell volumes, instancing for convection cells, GPU particles for nuclei and LOD on the cut face. The signature system is the living onion cutaway; the signature material is self-luminous plasma coloured by real temperature. Protect both above all.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE STAR WITH ITS HEART EXPOSED
- Open on a three-quarter view of a 15 solar mass red supergiant with one quarter sliced away: a deep orange hydrogen envelope, then nested bands of helium, carbon, oxygen, neon, magnesium and silicon shrinking to a pinprick violet-white iron core.
- The cut faces are crisp and glowing like a section drawing lit from within, with convection cells rolling in the envelope and a fine stellar wind leaving the limb.
- A hydrogen-burning ring at the base of the envelope flashes with fusion sparks while the silicon shell pulses far faster deep inside.
- Clean dark space, a faint distance scale and a small readout panel. No menu, title screen, loading screen or reveal; the star is already burning.

#### THE ONION CUTAWAY - SIGNATURE SYSTEM
- Core of iron (56Fe and 56Ni), surrounded outward by silicon, magnesium, neon, oxygen, carbon, helium and hydrogen shells. Each shell has its own thickness, temperature and burn product, driven by one star-mass parameter.
- A clipping shader removes a quarter wedge; the camera turns the cut face to the viewer and the cut control opens it from a narrow slot to a half star.
- Stages run in order: hydrogen to helium, helium to carbon and oxygen, carbon, neon, oxygen, silicon, then the alpha ladder up to 56Ni, which decays to 56Fe with a 6.1 day half-life. Each stage lights the next shell inward.
- When the iron core reaches about 1.4 solar masses and silicon burning ends, the readout shows "photodisintegration, electron capture, collapse"; the core dims and falls inward in under a second of star time, ending on a bright bounce flash.

#### THE PLASMA - SIGNATURE MATERIAL
- Plasma is self-luminous and translucent: blackbody colour runs from deep orange at 3,000 K in the envelope through gold at 10^7 K to blue-white at 3 * 10^9 K in the silicon shell, with emissive convection on the cut face.
- Convection cells: 600 instanced rising and sinking loops of brighter plasma in the envelope and outer shells.
- Fusion sparks: 40,000 GPU particles confined to their own shell, colliding in pairs, flashing and handing off to the next product, so every shell is busy at its own rate.
- The limb carries a thin granulated photosphere and a faint corona; the readout uses matching colours and small charts, never a wall of text.

#### THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED
- Fusion rate carries the Gamow factor exp(-3 (E_G / (4 k T))^(1/3)), with E_G = 2 m_r c^2 (pi alpha Z1 Z2)^2, about 493 keV for proton-proton fusion, rising steeply with the charges Z1 and Z2 of heavier nuclei.
- Burning temperatures are real to order of magnitude: hydrogen about 1.5 * 10^7 K, helium about 10^8 K, carbon about 6 * 10^8 K, neon and oxygen about 1.2 to 2 * 10^9 K, silicon about 3 * 10^9 K.
- Burning times for 15 to 25 solar masses: hydrogen roughly 10 million years, helium about 1 million years, carbon about 1,000 years, neon and oxygen months to a year, silicon days, core collapse under one second.
- Binding energy per nucleon peaks at 62Ni (8.795 MeV) with 56Fe close behind (8.790 MeV); the readout plots the curve and marks the burning product. Past the iron peak fusion costs energy, and that is what ends the star's life.
- The alpha ladder is 28Si, 32S, 36Ar, 40Ca, 44Ti, 48Cr, 52Fe, 56Ni, then 56Fe. Only real burning products of massive stars appear; nothing heavier than the iron peak is shown as a fusion product.
- Shell thicknesses and boundary radii are schematic: a real red supergiant envelope spans hundreds of solar radii while the iron core is about the size of Earth. Say so in the readout, and keep temperature and brightness relationships correct.

#### MOTION IN MANY SYSTEMS
- Convection cells rise and sink in 4 to 9 second loops, faster in the outer envelope than deep inside.
- Fusion sparks flicker at shell rates, lazy in hydrogen, frantic in silicon, and stop in iron.
- The timeline moves shell boundaries continuously, so inner shells grow and outer ones shrink with age.
- Stellar wind arcs off the limb on 6 second cycles while limb granulation boils every 3 seconds.

#### LIVING DETAIL AND SCALE
- A dot labelled "Earth" sits beside the iron core at true relative size, with a bar showing radius in solar radii.
- The binding energy curve marks the current product with a moving dot, and the stage shows a countdown of time remaining that visibly accelerates.

#### CONTROLS AND CAMERAS
- Five strict controls: star mass (15 to 25 solar masses), timeline scrub from main sequence to collapse, cut mode (quarter wedge, half, full sphere with ghost shells), element view, and time speed.
- Camera presets: full cutaway hero, iron core macro, silicon shell close-up, carbon and oxygen shells, envelope convection, collapse view from inside the core. Orbit, pan and zoom are live; reset returns to the opening frame at the start of the main sequence.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Shell geometry rebuilds only when timeline or mass changes; fusion particles live in one recycled instanced buffer; convection cells and wind use instanced LOD.
- The quality selector reduces spark count, convection cells and wind particles before it ever reduces shell accuracy, temperature mapping or the iron core.
- Target 55 FPS on a modern laptop, devicePixelRatio clamped to 2, no console errors.

Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a star's whole life in one cut face, and the iron at its heart explains the light it leaves behind.
```

</details>

## Other Ambitious Space Scenes

<a id="prompt-26"></a>

<details>
<summary><strong>26. Lightsail Probe - A Grain of Glass Pushed to the Stars</strong></summary>

A laser-pushed lightsail: a 1,000 square metre membrane rippling under a 100 GW phased beam.

```text
Create a maximum-ambition Three.js visualization of a laser-pushed lightsail probe leaving Earth: a wafer of glass and carbon a thousand square metres wide, riding a blinding column of coherent light out of orbit toward the stars. This must not be a rocket with a shiny dish, a generic flying saucer, a sail that hangs slack like bedsheet cloth, or a laser pointer aimed at a dot. It is the real proposal behind Starshot-style flight: photon pressure from a 100-gigawatt phased array pushing a sail 100 nanometres thick.

The goal is the visible impression of a sail light enough to be moved by light: about 160,000 instanced cells forming a diffraction grating across a 1,000 square metre membrane, 1,000 emitter tiles in the array behind it, and 60,000 dust motes and stray photons glittering in the beam. Achieve this with instanced sail panels, a shader-driven interference pattern, GPU particles and a distance-scaled LOD for the array. The signature system is the rippling, diffraction-coloured sail under photon pressure; the signature material is the glassy carbon membrane with coloured fringes crawling across it. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - A SAIL ON A PILLAR OF LIGHT
- Open just off the sunward side of the sail, looking slightly forward along the beam: the sail fills the middle of the frame like a vast square flower, its four corners curling back under the light, and the tiny probe capsule hangs at its center on a short boom.
- The laser beam enters from the lower left as a faint blue-white column made visible only by dust, its bright footprint burning a soft square on the membrane.
- Earth curves across the upper left behind the sail, blue limb, white weather and a thin airglow line, the Moon a small grey disc beyond it, and the laser array a bright chain of emitter tiles low in the lower left.
- The rest of the frame is sharp stars, the sail's far edge catching a thin rim of reflected light.
- No menu, title screen, loading bar or reveal. The sail is already rippling and leaving on frame one.

#### THE SAIL - A MEMBRANE THAT RIDES ON LIGHT
- The sail is a 1,000 square metre square, 100 nanometres thick, built as a carbon lattice stiffened by a thin rim; it is divided into 8,000 instanced panels in 160,000 visible cells, each with its own slight curvature.
- Photon pressure makes the membrane ripple: a fine flutter at 0.5 to 2 Hz, a slow corner wave every four seconds, and a whole-sail breathing wobble as the beam spot wanders.
- The sail acts as a diffraction grating, so laser light breaks into bands of red, gold, green and violet that crawl outward from the beam footprint as the array rephases.
- The payload sits on a thin central boom: a capsule the size of a postage stamp with a camera, a laser communication mirror and two tiny status lights.
- Seen from far away, the sail collapses into a brilliant star with a fine four-point diffraction cross, like a telescope glint, while the beam fades into darkness.

#### THE GLASSY CARBON MATERIAL - A THIN FILM FULL OF COLOUR
- The membrane is translucent blue-black carbon: dark and silvery at the center, clear at the edges, so starlight passes through with a faint shift of colour.
- Thin-film interference gives the surface its palette: orange and cyan sheets slide across the panels as the viewing angle changes.
- The laser array is a kilometre-scale truss of solar panels carrying 1,000 hexagonal emitter tiles, each with cooling fins and a small cyan status light.
- Earth is rendered honestly: ocean blue, cloud decks, brown continents, a soft terminator and a thin blue airglow edge, with no painted glow.
- Stars stay hard points, and the only flare is the soft bloom where the beam strikes the sail.

#### MOTION IN MANY SYSTEMS
- Sail flutter runs at 0.5 to 2 Hz, with a slow corner wave every four seconds and a gentle roll of the whole sail every nine seconds.
- Array phasing travels across the tiles as a rolling wave every 2.5 seconds, so the coloured fringes on the sail slide outward at about one fringe per second.
- Dust in the beam sparkles and streaks past the membrane every 0.3 seconds, each mote flaring as it crosses the light.
- The capsule spins about 20 revolutions per minute for stability, and its two status lights blink once per second.
- Earth turns slowly beneath the sail, its terminator creeping across the Pacific over about 90 seconds.
- The laser array drifts in its own slow orbit, tiles adjusting by a fraction of a degree every two seconds to hold the spot on the sail.

#### LIVING DETAIL AND SCALE
- Earth and Moon share the frame as scale anchors: the sail is about as wide as a football pitch, and the entire probe could rest on a thumbnail.
- Tiny pings flash along the sail rim where dust grains strike it every few seconds, each a small bright point with a brief echo ripple.
- A crewed maintenance craft, the size of a leaf at this distance, hangs near the array with a warm cabin light and a blinking docking strobe.
- The probe's camera lens catches one clean glint as the capsule turns, a last eye looking back toward home.
- A faint grid of calibration marks is etched near the sail corners, visible only in the close-up preset.

#### CONTROLS AND CAMERAS
- Laser power from 0 to 100 gigawatts: the beam brightens, the ripple deepens, and a readout shows acceleration rising with power.
- Array phasing: widens or tightens the beam spot, shifting the colour fringes and the spot shape on the sail.
- Sail spin from 0 to 30 revolutions per minute, changing the stability wobble and the capsule's turn.
- Camera presets: beam-side hero, sail close-up, array looking up, Earth and sail wide, capsule macro, far-field glint.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Sail panels are instanced with per-panel curvature and colour; beyond 200 metres the panels merge into one displaced shader plane with the same ripple and fringes.
- Beam dust is one GPU particle draw call, and the array collapses from instanced tiles to a glow sprite with a few bright points at distance.
- Earth and Moon use LOD spheres with procedural cloud and terrain shaders, simplifying cloud detail at range.
- Quality selector cuts panel count, dust motes, array tile detail and cloud octaves before ever cutting the ripple, the diffraction fringes or the sail material.
- devicePixelRatio clamped to 2. Target a modern laptop.

Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a piece of glass lighter than a paperclip, leaving home on a column of light.
```

</details>

<a id="prompt-27"></a>

<details>
<summary><strong>27. O'Neill Cylinder - The Valley That Curves Up</strong></summary>

Inside an O'Neill cylinder, where a countryside curls overhead and the weather falls outward.

```text
Create a maximum-ambition Three.js environment set inside an O'Neill cylinder: a rotating space habitat eight kilometres long and 1.6 kilometres in radius, where three land strips curve up into the sky overhead, a river runs through a town in the valley, and the far end of the cylinder hangs in the air like a second horizon. This must not be a ring station seen from outside, a curved floor under a painted skybox, a sterile white corridor or a tiny asteroid colony. It is a whole living countryside wrapped around the inside of a spinning can.

The goal is the visible impression of a complete small nation under one curved sky: about 300,000 instanced trees, 1,900 buildings, 6,000 cloud puffs forming 300 clouds, 240 boats and 1,400 moving vehicles. Achieve this with instanced vegetation and buildings, merged town blocks, nested terrain LOD and shader-driven weather. The signature system is the curving landscape with its own weather overhead; the signature material is sunlit living terrain seen through soft aerial haze, from meadow grass to far blue hills. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE SKY IS A HILLSIDE
- Open on a grassy hill on the central land strip about 150 metres above the river valley: a town of stone and timber houses with tiled roofs and glowing windows lines the river in the middle distance, a road winds up the slope past orchards, and a small stone bridge crosses the water.
- Overhead the far side of the cylinder curls up and over like the lid of the world: its forests, patchwork fields and two lakes hang above the town with cloud shadows sliding across them.
- Three long window strips of thick glass run the length between the land strips, blazing with low afternoon sun and showing the black starfield beyond; at the top of the frame the far end cap hangs eight kilometres away in blue haze.
- Light comes from the sun strips high on the right, warm and clear, with the hill throwing a long shadow toward the river.
- No menu, title screen, loading bar or reveal. The cylinder is already turning and the town is already busy on frame one.

#### THE CYLINDER - LAND THAT FOLDS INTO SKY
- Build the full interior: a radius of 1.6 kilometres and a length of 8 kilometres, with three land strips alternating with three window strips, closed by machined end caps with docks, hangars and a central zero-gravity hub.
- At the hub, a small observation deck and cargo tether float weightless above the landscape; the axis is visible as a bright line running the length of the far end.
- Weather lives inside: clouds form over the lakes, drift along the strip and drop short rain curtains on the far fields, all falling outward toward the ground.
- The ground is curved, so the horizon climbs on both sides and distant land rises into the sky; rivers run down the middle of each strip, fed by lakes and snowmelt from a small range of hills.

#### THE LIVING MATERIAL - SUNLIT GROUND AND SOFT HAZE
- Near ground is a real meadow: instanced grass blades with wind waves rolling through them, wildflowers in patches, fence posts, stepping stones and a worn dirt path.
- Town buildings vary by age and use: timber frames, brick walls, stone plinths, slate and clay tiles, shutters, chimneys, awnings and balconies, with small per-building variation.
- Water is a moving shader surface: the river catches sky and hills, riffles run around bridge piers, and the lake reflects the window strips above.
- Window strips are thick framed glass with inner ribs, condensation and faint dust, the sun a hard white bar beyond them.
- Aerial haze deepens with distance so the far side of the cylinder falls into soft blue, which makes the curve read as enormous space rather than a painted backdrop.

#### MOTION IN MANY SYSTEMS
- The cylinder turns once every 80 seconds, which produces the full 1 g at the outer floor by the real relation a = omega^2 r.
- Sunline mirrors swing slowly to sweep morning, noon, dusk and night over about two minutes, and at night the window strips dim to deep blue while town windows light up one by one.
- Clouds drift along the strip at about 8 metres per second, and a rain curtain walks across the far fields every 40 seconds.
- The river flows at about two metres per second with rapids at the bridges, boats tack across the lake and a paddle steamer leaves a slow wake.
- A train crosses the valley every 30 seconds with lit windows, road traffic pulses along the lanes in small streams, and a light aircraft flies along the axis every 20 seconds.
- Wind waves run through the grass and crops at 3 to 6 metres per second, with tree crowns swaying a beat later.

#### LIVING DETAIL AND SCALE
- Near the camera, a picnic blanket holds two people, a basket and a dog that trots a few steps and stops; a bicycle leans on a fence post.
- On the hill below, a farmer drives a tractor along a terrace, cutting a slow line in a golden field.
- The town has small stories at street level: a market square with stalls and awnings, a bell tower, laundry lines, a ferry landing and children running across the bridge.
- The little airfield has a parked aircraft and a windsock that swings as the mirrors change the light, pointing always along the valley.
- At night the foreground is lit by a single lantern on the picnic blanket, and a meteor streaks across the black gap between land strips.

#### CONTROLS AND CAMERAS
- Spin gravity from 0 to 1 g, showing the live value of a = omega^2 r, changing rotation speed and how hard the rain falls.
- Time of day: dawn, bright noon, golden dusk, and night with town lights and dark window strips.
- Activity density: quiet, weekday, festival, changing traffic, boats, market stalls and people.
- Camera presets: hilltop hero, river level, rooftop perch, axis view along the whole valley, far end cap, exterior view of the cylinder turning among stars.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Terrain uses nested quads with LOD rings around the camera, from individual grass clumps to simplified far strips; trees and buildings are instanced with per-instance variation and distance capsules.
- Clouds and rain are shader sprites and GPU particles in one draw call each; water is a shared shader with simplified reflection at range.
- Quality selector cuts tree count, cloud puffs, boat and vehicle counts, grass density and cloud octaves before ever cutting the cylinder curve, the weather cycle, the day and night transition or the living terrain material.
- devicePixelRatio clamped to 2. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a whole countryside curled inside a can, and every evening it tucks itself in under its own sky.
```

</details>

<a id="prompt-28"></a>

<details>
<summary><strong>28. Shackleton Crater - First Sunrise at the Lunar South Pole</strong></summary>

First sunrise in months on the Shackleton Crater rim, with hard light, black shadow and ballistic rover dust.

```text
Create a maximum-ambition Three.js scene of the first sunrise in months at a lunar south pole base on the rim of Shackleton Crater: a thin blade of white light slides across the highest peaks, the crater floor stays in ink-black shadow, and far below a small chain of warm lamps marks the base. This must not be an Earth sunrise with an orange sky, a flat grey plain, a toy moon base under a painted starfield, or a fade up from black. Sunlight on the Moon is a hard white razor with no glow, no air and no colour in the sky.

The goal is the visible impression of sunlight as a moving edge: about 420,000 instanced regolith stones and boulders across six square kilometres, 14 rim solar towers carrying 1,800 tracking reflector cells, nine pressurised modules, six rovers and 60,000 dust grains thrown from rover wheels along true ballistic arcs. Achieve this with a quadtree heightfield terrain, instanced rocks, cascaded shadows and a terminator computed from the real sun direction. The signature system is the moving terminator and the grazing light on the rim; the signature material is raw lunar regolith, glassy grey grains in blinding light and absolute black shadow. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - THE LIGHT ARRIVES ON THE PEAKS
- Open at human eye level on the crater rim just outside the base airlock: dark, dusty regolith and crisp boot prints fill the foreground, a survey stake with a stiff orange ribbon stands at the left, and a ridge of jagged peaks rises across the middle of the frame.
- A thin blade of white light lies along the highest summits, while everything below it, including the crater floor and the base modules, is still in deep black shadow picked out by warm lamps and lit window strips.
- Earth hangs low over the far rim, a blue and white gibbous disc that does not move; the Milky Way runs faintly across the black sky and the stars are sharp and still.
- Two suited crew stand small in the lower left, one pointing at the lit ridge, the other beside a camera on a tripod.
- No menu, title screen, loading bar, fade or reveal. The terminator is already crawling across the peaks on frame one.

#### THE TERMINATOR - SUNLIGHT AS A MOVING RAZOR
- Build the real crater shape as a heightfield: Shackleton is about 21 kilometres wide and 4 kilometres deep, with a rim ridge that catches sunlight first and an interior floor in permanent shadow.
- Sunlight is computed from a low sun direction, so the lit region is a hard polygon of peaks and ridges that advances with the sunrise progress slider, not a painted gradient.
- At grazing angles every raised object throws a shadow many times its own height: boulders become monuments, solar towers draw long dark bars across the dust, and the module roofs throw stripes on the ground.
- Shadows are black, filled only by a faint earthshine term that can be turned down to zero; lit ground is a near-blinding pale grey with visible grain and no atmospheric softening.
- The sun itself is a small hard white disc that clears the ridge near the end of the sequence, with no halo and no reddening.

#### THE LUNAR MATERIAL - REGOLITH, HARD LIGHT, BLACK SHADOW
- Regolith is grey-brown and glassy: fine dust, micro-craters, scattered pebbles and larger fractured boulders with sharp fresh edges and dust-caked tops.
- Boot prints have crisp ridges and hold their shape; rover tracks show chevron tread with berms on the edges, and no dust hangs in the air behind them.
- Base modules are quilted white insulation, gold foil, radiator panels, handrails and ladders, with dust coating their lower halves and lamps casting warm pools on the ground.
- At the crater floor, ice-bearing slabs show pale blue-grey glints under floodlights, with a mining machine cutting a trench and a heap of spoil.
- Earth shows ocean blue, white cloud swirl and a soft terminator, while the sky has no thick air: stars are points and the Milky Way is a faint dusty band.

#### MOTION IN MANY SYSTEMS
- The terminator crawls across the ridges at about one metre per second of shadow travel, a compressed pace, sweeping the whole rim in a 90-second loop.
- Earth holds its place above the far rim and sways slightly in a slow libration cycle of about 60 seconds.
- Six rovers move at about two metres per second on the crater floor and along the rim road, their wheels throwing dust in pure ballistic arcs that land in two to three seconds under one-sixth g.
- The mirror cells on the solar towers tilt in small steps every two seconds to follow the sun, each tilt flashing a brief reflection.
- Two suited crew walk slowly toward the viewpoint at under a metre per second in a low hopping gait, with suit lamps bobbing and a radio strobe blinking.

#### LIVING DETAIL AND SCALE
- Footprints run from the airlock hatch to the viewpoint, with a shovel stuck upright in a small heap of spoil beside a sample tray.
- Through the module windows tiny silhouettes of crew sit at a table, a plant glows under a grow lamp and a monitor adds its faint blue light.
- The ribbon on the survey stake is taut and still, because there is no air to move it; the only motion is the shadow of the stake creeping across the dust.
- At the end of the sequence, a single flare of light catches the edge of the main airlock as the sun clears the ridge and the first sunbeam falls across the base.

#### CONTROLS AND CAMERAS
- Sunrise progress: scrubs from first light on the peaks to full sun on the ridge and a racing shadow line across the crater floor.
- Earthshine fill: from zero to subtle, so the viewer can see how little light the shadow really holds.
- Lamp glow: brightens or dims base windows, suit lamps and floodlights.
- Camera presets: rim hero, suit close-up, base orbit, crater floor under floodlights, Earth and sun alignment, wide orbital view of the crater.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- Terrain is a quadtree heightfield with displacement for fine grain near the camera and simplified geometry far away, while a single directional light with a tight cascade near the viewer produces crisp long shadows.
- Rocks and pebbles are instanced with per-instance shape and distance LOD; base modules and rovers use merged geometry with instanced fittings.
- Quality selector cuts rock count, dust grains, terrain mesh density, star count and cascade size before ever cutting the moving terminator, the hard-shadow contrast, the regolith material or the black sky.
- devicePixelRatio clamped to 2. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a blade of sunlight finds a handful of people waiting at the edge of the shadow.
```

</details>

<a id="prompt-29"></a>

<details>
<summary><strong>29. The Comet That Breathes - Flyby of a Dirty Ice Mountain</strong></summary>

A comet nucleus turning in sunlight, with sun-driven jets, a green-blue coma and slow ballistic dust.

```text
Create a maximum-ambition Three.js flyby of a comet nucleus: a dark, duck-shaped mountain of ice and dust five kilometres long, turning slowly in vacuum while jets of gas and dust burst from its sunlit pits and feed a green-blue coma. This must not be a snowball with a tail, a smooth potato wrapped in fog, a static space rock or a rocket exhaust plume. It is a low-gravity world where sunlight makes geysers and every grain falls back in a slow arc.

The goal is the visible impression of a small world breathing: about 250,000 instanced boulders and pebbles over a 12 square kilometre nucleus, 60 active vents each with its own dust jet, and roughly 2.5 million implied grains in the jets and coma. Achieve this with a displaced LOD mesh, instanced boulders, GPU particle jets with analytic ballistic motion and a layered shader coma. The signature system is the sun-driven vents and their curved dust; the signature material is black crusted ice-dust opening onto bright blue ice, wrapped in a green-blue glow. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - A MOUNTAIN OF ICE THAT STEAMS IN THE SUN
- Open about 400 metres off the comet's sunlit flank: the nucleus fills two thirds of the frame in its double-lobed shape, a smaller head on the left joined by a thin neck to a fat body on the right, with a layered cliff face and house-sized boulders in the foreground.
- Three jets burst from pits along the neck and lower body, fanning into faint sunlit cones where individual grains glint, while a soft green-blue coma wraps the dark limb.
- The sun sits just behind the upper right edge, so the nucleus is partly backlit: cliff tops carry a thin white rim, the faces below are black, and the jets glow at the edge.
- A small landing probe hangs in the lower left on a slow descent, its thruster puffing a tiny white plume, and the black sky behind is dense with sharp stars and a faint Milky Way.
- No menu, title screen, loading bar or reveal. The jets are already firing and the nucleus is already turning on frame one.

#### THE JETS - SUNLIGHT MAKES THE GEYSERS
- Place 60 vents on the nucleus, mostly on the sunlit hemisphere, with activity driven by local sun angle and a per-vent volatility, so a vent wakes at sunrise, peaks near midday and falls quiet at sunset.
- Three jet types share the surface: narrow collimated jets from pit walls, broad dusty fans from smooth plains, and faint wide curtains near the terminator driven by more volatile ices.
- Each vent launches grains at 0.5 to 5 metres per second under a gravity of about one ten-thousandth of Earth's, so the dust curves visibly and either falls back to the surface or drifts away into the coma.
- Vent bases glow from inside: bright pits with layered walls where ice under the dark crust turns to gas and drags dust outward.
- Scale honesty is part of the look: the coma glow is boosted about ten times over what an eye would see, and a readout names the boost so the spectacle stays honest.

#### THE NUCLEUS MATERIAL - BLACK CRUST OVER BLUE ICE
- The surface is charcoal-dark, brittle and cracked, with smooth plains, rubble fields, vertical cliffs of banded ice and dust, and deep pits with stepped walls.
- Where the crust has broken away, bright water ice shows as pale blue-white scarps that scatter sunlight strongly against the dark ground.
- Lighting is a single hard sun with almost no fill: shadows are deep black, and backlit dust glows while sunlit dust sparkles.
- A small lander with a dish, three anchoring harpoons, short solar wings and a sample oven sits anchored to a cliff, with warm status lights and a thin tether.
- The coma is a soft layered glow, green from carbon molecules and blue from carbon monoxide ions, brightest near active vents and thinning into space.

#### MOTION IN MANY SYSTEMS
- The nucleus turns once every 120 seconds, a compressed version of a roughly 12-hour real rotation, carrying vents in and out of sunlight so jets switch on and fade around the terminator.
- Each vent pulses irregularly on a three to nine second cycle, with a brighter outburst every 25 seconds that sends a fresh shell of grains into the coma.
- Dust grains follow their ballistic arcs for four to twelve seconds before landing or escaping, while the finest grains stream away into the coma over about 40 seconds.
- The descending probe loses about five metres per second, puffs its thruster every five seconds and sways gently as it steers around a jet.
- The anchored lander's dish turns in small steps every eight seconds, tracking the probe, and its beacon blinks once a second.

#### LIVING DETAIL AND SCALE
- The probe carries a blinking beacon, a camera port, folded sampling arms and a foil-wrapped body, with a tiny warm light on its side that reads as home.
- The anchored lander shows human work at this scale: a drill rod, a sample capsule, a dish wrapped partly in dust and a handrail leading to an instrument box.
- The neck of the comet is a bridge of rubble and ice where boulders balance on the edge, and layered cliffs resemble a cut cake of dust and ice.
- A single drift of grains crosses the starfield behind the limb, a hint of the coma spreading outward far beyond the nucleus.

#### CONTROLS AND CAMERAS
- Local sun angle: rotates the nucleus under a fixed sun so vents can be watched waking and fading at the terminator.
- Jet activity from 0 to 150 percent, standing in for distance from the Sun, from a quiet comet to a near-perihelion outburst.
- Coma glow exaggeration slider with the live boost value shown, from honest low glow to the dramatic view.
- Camera presets: flank hero, jet base close-up, neck pass, probe follow, terminator edge, wide departure showing the full coma.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- The nucleus is one displaced LOD mesh with instanced boulders that gain detail near the camera, while the far lobe falls back to simplified geometry with the same silhouette.
- Jets are GPU particle systems in a handful of draw calls with analytic ballistic motion for the dense core of each jet and a shader for the fine haze.
- The coma uses a few layered billboards with cheap noise, and shadows come from a single cascade fitted to the visible hillside.
- Quality selector cuts boulder count, grains per vent, coma layers and haze resolution before ever cutting jet physics, the ballistic dust arcs, the crust-and-ice material or the hard sunlight.
- devicePixelRatio clamped to 2. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: a mountain of dirty ice, breathing in the sun and pulling its own dust back down.
```

</details>

<a id="prompt-30"></a>

<details>
<summary><strong>30. Voyager's Last Portrait - The Pale Blue Dot</strong></summary>

The last portrait from six billion kilometres out: a sunbeam, a worn probe and Earth as one pale blue point.

```text
Create a maximum-ambition, quiet Three.js scene of a lonely probe six billion kilometres from home, turning its camera back toward the inner solar system: a grey spacecraft with a white dish in the foreground, a sunbeam crossing the frame, and far away inside a single ray of scattered light, a tiny pale blue point that is Earth. This must not be a dramatic spacescape, a nebula wallpaper, a big blue planet, a sparkle demo or a copy of the mission's own photograph. It is the view from the edge of the planetary system, built so that one point of light feels enormous.

The goal is the visible impression of almost nothing, perfectly lit: about 9,000 dust motes drifting in the sunbeam, a spacecraft built from roughly 600 merged parts, and 12,000 sharp stars behind it. Achieve this with merged probe geometry, instanced foil facets, one additive beam shader and a procedurally drawn Earth that is one to twelve pixels wide. The signature system is the sunbeam and the pale dot held inside it, with real parallax as the look-back angle changes; the signature material is the dusty scattered sunlight together with worn gold foil, matte white dish paint and stitched insulation cloth. Protect both above everything.

If you use Three.js, add an import map before the module script mapping "three" and "three/addons/" to the same pinned version, and import only via those names. Everything procedural; no external assets, images or models.

#### FIRST FRAME - ONE POINT IN A BEAM
- Open just above and behind the spacecraft's bus, so the probe fills the right third of the frame: the large white dish with its feed tripod on the right, a long truss boom angled down to the left, and a ribbed power cylinder with dark fins near the end of that boom.
- A broad diagonal beam of pale sunlight crosses from the upper left to the lower right, dust motes glowing gold inside it; near the middle of the beam hangs one pale blue point, no larger than a pinprick, that is Earth.
- The sun itself sits just outside the upper left corner, its glare touching the dish rim with a soft bloom, while the Milky Way slants across a black sky full of hard, steady stars.
- A gold record cover with etched circles and a clipped stylus cartridge is visible on the bus, and a small calibration target catches light on the boom.
- No menu, title screen, loading bar, fade or reveal. The probe is already turning back toward home on frame one.

#### THE BEAM AND THE PALE DOT - A WORLD INSIDE A RAY
- Earth is drawn as a procedural sprite that stays between one and two pixels at normal view, a cool blue-white speck sitting inside the beam with no halo, no ring and no arrow.
- In the Earth close-up preset the speck resolves to a tiny disc about twelve pixels wide with ocean blue, a hint of white cloud and a thin lit limb, still no recognisable continents.
- The beam behaves like sunlight scattered inside camera optics: sharp-edged shafts fixed to the camera direction, a bright core near the hidden sun, soft falloff across the frame, and the dot stays put inside the light.
- Look-back angle drives real parallax: as the angle changes, Earth slides across the beam and shifts against the far stars, the way a nearby point moves against a distant field when the observer moves.
- The sun is masked just outside the frame and appears only as a row of soft lens ghosts, each sliding across the frame as the camera orbits.

#### THE PROBE MATERIAL - GOLD FOIL, WHITE DISH, STITCHED CLOTH
- The high-gain dish is a 3.7-metre white paraboloid with rib seams, fine dust in the creases and a scuffed centre, its paint chipped at the rim.
- Gold foil covers the bus in about 5,000 crinkled facets, each catching the sun at a slightly different angle so the craft glints as it rolls.
- Insulation cloth is black, stitched and slightly sagging between fasteners; cable bundles are laced with ties, and bolts, washers and safety wire sit at the joints.
- The record cover is a gold-plated disc in an aluminium case etched with a stylised original diagram: a starburst of lines, a pair of circles and a spiralling waveform, plus a stylus and cartridge clipped beside it.
- The starfield is one sharp layer with realistic colour temperature, a faint zodiacal glow and a few Kuiper Belt specks.

#### MOTION IN MANY SYSTEMS
- The scan platform turns about one degree per second, swings back toward the inner system within 25 seconds, then holds with a tiny hunting wobble.
- The spacecraft rolls slowly, about one revolution every twenty seconds, scaled from the real spin-stabilised roll so the dish light moves across the frame.
- About 9,000 dust motes drift through the sunbeam in one draw call, slow near the camera and streaking faster farther away.
- Earth drifts inside the beam and slides against the stars as the look-back angle changes, moving fastest during the first few seconds of a camera orbit.
- Lens ghosts slide across the frame with every camera move, and the beam's brightness flickers by a few percent as the attitude changes.
- A Kuiper Belt speck crosses the lens every three to five seconds, each one a brief soft streak.

#### LIVING DETAIL AND SCALE
- A red tag looped around a latch reads "REMOVE BEFORE FLIGHT" in small capital letters, still tied on after decades in space.
- The tiny Pale Blue Dot is the scale anchor: everything people have built, every city and ocean, sits inside one mote of light at the end of the beam.
- A tiny warm navigation light blinks on the boom once every two seconds, the only saturated colour on the craft.

#### CONTROLS AND CAMERAS
- Look-back angle: sweeps the camera a few degrees, sliding Earth across the beam and against the stars through true parallax.
- Beam intensity from 0 to 100 percent: at low intensity Earth simply vanishes, and at full it burns pale white around the dot.
- Camera distance from 2 to 60 metres: the probe shrinks while Earth and the beam stay fixed in direction.
- Camera presets: last portrait hero, Earth close-up, record cover, dish rim and lens ghosts, boom against the Milky Way, deep wide field.
- Orbit, pan and zoom are active; reset returns to the exact opening view.

#### PERFORMANCE AS A FIRST-CLASS FEATURE
- The probe is merged static geometry with an LOD ladder from rivets to a simple silhouette, and the foil is one instanced facet mesh using normals for glints.
- The beam is a single additive shader cone; dust is one GPU particle draw call; lens ghosts are six soft quads; stars are one Points shader.
- Earth is a tiny procedural billboard that swaps to a low-poly sphere with a cloud shader only in the close-up preset.
- Quality selector cuts dust motes, foil facet detail, star count, ghost layers and Kuiper specks before ever cutting the sunbeam, Earth's place inside it or the worn probe material.
- devicePixelRatio clamped to 2. Target a modern laptop.
Smooth on a modern laptop, devicePixelRatio clamped to 2. The outcome: everything you have ever known, resting in a single beam of stray light.
```

</details>

## Why these prompts work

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

## Revision pass

What changed from the first draft of this collection, and why.

- **Banned lists tightened.** First drafts banned one or two lazy answers. Every prompt now names four to six specific failures (a rocket with a shiny dish, a static cutaway, a slow-motion effect with no numbers), so the cheap path is closed by name.
- **Countable goals added.** Drafts relied on words like "countless" and "dense". Every prompt now carries explicit counts and states which numbers are real physics and which are visual scale.
- **Physics made honest and units given.** The six physics prompts gained a section called "THE HONEST PHYSICS - WHAT IS REAL AND WHAT IS SCALED" with constants, formulas, units and live readouts. The figure-eight orbit now loads the exact Chenciner-Montgomery state instead of being tuned by eye. The pulsar runs at a stated slow-motion factor instead of pretending to show 625 rotations per second. The lensing prompt names the thin-lens approximation and the Schwarzschild geodesic equation, and says which is active. The kilonova separates screen minutes from real seconds to days. The Taumoeba bloom is labelled as speculative biology.
- **Signature system and material made singular.** Early drafts gave each scene three or four "main" effects. Each prompt now has one signature system and one signature material, and the quality selector protects them above all else.
- **Controls reduced.** First drafts listed 8 to 10 sliders. Every prompt now has 3 to 5 strict controls, 4 to 6 camera presets and one exact reset, so each control maps to a visible change.
- **Opening shots made concrete.** FIRST FRAME bullets now state what sits at centre, what fills every edge and where the light comes from, and they ban menus, title screens, loading screens, fades and reveals.
- **Motion counts raised.** Every prompt now runs at least five moving systems with their own periods or speeds, so no scene depends on a single animation loop.
- **Lengths trimmed into range.** The longest first drafts ran past 7,000 characters. Cuts removed repeated physics explanations and duplicate performance bullets. Final prompts run from 5,760 to 6,995 characters.
- **Dash cleanup.** Every em dash and en dash was replaced with commas, colons or short sentences. The check script fails on any non-ASCII character in README.md, prompts.json, ANALYSIS.md or the commit message.
- **Tone kept from the petergpt collection.** Opening "Create a maximum-ambition Three.js ...", "This must not be ...", caps section headings, compact controls and a closing "The outcome: ..." line.

## Honest limits

A strong model can fake a beautiful single frame of almost anything in this list. It can fake a nebula, a ring system, a probe and a starfield in one screenshot, and a careful viewer will not spot the shortcuts. What it cannot fake is behavior over time under a control.

- In the space visualizations, motion is largely artistic. Particle arcs, Keplerian shear, sun-driven jets and gravity-driven dust are simple enough that a model can compute them honestly. Gas mixing, turbulence and radiation transfer are illustrative, and the prompts say so where it matters.
- In the Project Hail Mary scenes, the spectacles are invented places inspired by the film's ideas. The centrifuge gravity, the gas boundary, the ballistic dust and the thermal view can be computed. The biology of Astrophage and Taumoeba is fiction, and the Taumoeba prompt states that.
- In the physics simulations, the readouts, formulas and invariants (redshift factor, Doppler factor, energy drift, scale factor, deflection angle) are checkable and can be honest. Resolution, time steps and particle counts are always compromises, and a browser cannot run a full N-body galaxy collision or a 3D neutrino supernova in real time. Each prompt names what is computed live and what is precomputed or scaled.
- In the structures and quiet scenes, engineering details (the centrifuge, the sail, the cylinder, the lunar base, the probe) are plausible designs, not certified ones. They look right and obey the stated physics where the prompt gives numbers.

The full notes, scene type by scene type, are in [ANALYSIS.md](ANALYSIS.md).

## Files

- README.md: the full collection in order, the "Why these prompts work" analysis, the revision pass and the honest limits.
- prompts.json: the same 30 prompts as data, in the same order, shaped as { "title": "...", "prompts": [ { "title": "...", "prompt": "..." } ] }.
- ANALYSIS.md: longer notes and honest limits, scene type by scene type.

## Dashboard

A static web dashboard sits beside the collection files. It shows all 30 prompts in full, in order, with search, category and tag filters, sorting, expand and collapse, one-click copy and read-aloud. The view state (search, category, tag, sort and the open prompt) lives in the URL, so any view can be shared. The dashboard never changes README.md, ANALYSIS.md or prompts.json.

The dashboard is built with Vite, React, Radix UI and Motion. Source files live in src/ and scripts/, and the built static site is in docs/.

- Run locally: `npm install`, then `npm run dev`. Open http://localhost:3001.
- Rebuild the prompt data and the static site: `npm run build`. The data step reads README.md and prompts.json and writes src/data/collection.json; prompts.json is never modified.
- Preview the built site: `npm run preview`.

### Publish with GitHub Pages

The built site is in docs/ and uses relative asset paths. In the GitHub repository, open Settings, then Pages. Set Source to "Deploy from a branch", Branch to "main", folder to "/docs", and save. The dashboard then opens at https://sarang-cmd.github.io/space-3d-prompt-collection/.

### Groq key and models

The prompt studio and the Listen button call the Groq Cloud API directly from the browser. Add a Groq key with the "Add Groq key" button. The key is saved in the browser's local storage only, is sent only to api.groq.com, and is never committed. Create a free key at https://console.groq.com/keys.

- Prompt writing: openai/gpt-oss-120b (default) or openai/gpt-oss-20b. The system prompt is built from the rules in README.md and ANALYSIS.md.
- Read aloud: canopylabs/orpheus-v1-english, one of six voices, in clips of up to 200 characters per request (the model limit).

Free plan rate limits change over time. Errors from a missing key, a rejected key or a rate limit are shown on the page.
