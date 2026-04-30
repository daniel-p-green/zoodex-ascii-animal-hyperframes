---
name: ASCII Animal HyperFrames
description: This skill should be used when the user asks to "make an animated ASCII animal", "create ASCII animal video", "put an ASCII animal above the heading", "make a ZooDex mascot", "generate animated ASCII art in HyperFrames", or wants text-art animals rendered as a HyperFrames HTML video composition.
version: 0.1.0
---

# ASCII Animal HyperFrames

Create animated ASCII animal title cards as HyperFrames projects. Favor a sparse mascot treatment: a small text-art animal above a clean heading, generous negative space, tiny colored ASCII accents around the mascot, and animation made from discrete text-art frames rather than image assets. ZooDex animals use profile-specific colors, accents, shape variants, and motion. Treat any external event page as visual inspiration only, not as an affiliation or brand target.

## Workflow

1. Define the output request:
   - Animal or mascot type.
   - Heading text.
   - Aspect ratio: use `16:9` for web hero/title cards and `9:16` for social.
   - Duration: default to `8` seconds.
   - Style: default to `zoodex-dark`; use `zoodex-light` for white-page output. `devday-dark` and `devday-light` are kept only as backwards-compatible aliases. Do not imply the output is affiliated with any event or company.

2. Generate a project with the bundled script:

   ```bash
   node skills/ascii-animal-hyperframes/scripts/create-ascii-animal.mjs \
     --animal frog \
     --heading "ZooDex" \
     --output zoodex-frog \
     --ratio 16:9 \
     --duration 8 \
     --style zoodex-dark
   ```

   Generate a specific shape variation:

   ```bash
   node skills/ascii-animal-hyperframes/scripts/create-ascii-animal.mjs \
     --animal dog \
     --variant puppy \
     --heading "ZooDex" \
     --output zoodex-dog-puppy
   ```

   Generate every animal as separate HyperFrames projects:

   ```bash
   node skills/ascii-animal-hyperframes/scripts/create-ascii-animal.mjs \
     --all \
     --heading "ZooDex" \
     --output zoodex-batch \
     --style zoodex-dark
   ```

   Generate every animal and every shape variant:

   ```bash
   node skills/ascii-animal-hyperframes/scripts/create-ascii-animal.mjs \
     --all-variants \
     --heading "ZooDex" \
     --output zoodex-variant-batch \
     --style zoodex-dark
   ```

3. Validate with HyperFrames:

   ```bash
   cd zoodex-frog
   npx hyperframes lint
   npx hyperframes inspect --samples 12
   npx hyperframes preview --port 3002
   ```

4. Render only after lint and inspect pass:

   ```bash
   npx hyperframes render --quality standard --output renders/ascii-animal.mp4
   ```

5. Convert to a looping GIF when the deliverable is a shareable sticker, README asset, Slack/Discord loop, or quick social preview:

   ```bash
   ffmpeg -y -i renders/ascii-animal.mp4 \
     -vf "fps=15,scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96[p];[s1][p]paletteuse=dither=bayer" \
     -loop 0 renders/ascii-animal.gif
   ```

## Gallery First

For exploration, generate a local contact sheet before making final HyperFrames projects:

```bash
node skills/ascii-animal-hyperframes/scripts/create-ascii-gallery.mjs \
  --output zoodex-gallery \
  --style zoodex-dark
```

Use the gallery to compare silhouettes, profile colors, motion ideas, and accent placement. After selecting one animal, create the final HyperFrames composition with `create-ascii-animal.mjs`.

List available ASCII animals:

```bash
node skills/ascii-animal-hyperframes/scripts/create-ascii-animal.mjs --list
```

List variants for one animal:

```bash
node skills/ascii-animal-hyperframes/scripts/create-ascii-animal.mjs \
  --animal dog \
  --list-variants
```

Keep the library ASCII-only. Every bundled animal frame and accent is validated at module load and fails fast if a non-ASCII character is introduced.

## Imagegen Ideation Lane

Use imagegen for ideas when the user wants broader mascot exploration before committing to ASCII. Keep it upstream:

1. Generate 4-12 simple mascot concept images or sketches.
2. Pick the strongest silhouette, pose, expression, and motion idea.
3. Translate the concept into 3-5 hand-authored ASCII frames.
4. Preserve frame dimensions and animate the ASCII in HyperFrames.

Imagegen prompt shape:

```text
Use case: stylized-concept
Asset type: ASCII mascot ideation reference
Primary request: simple mascot ideas for a tiny animated ASCII animal above a clean product heading
Style/medium: minimal line-art character sketches, clean silhouette, front-facing, playful but restrained
Composition/framing: centered single mascot on plain white background, no scene
Color palette: one or two accent colors only
Constraints: no text, no logo, no complex shading, no detailed background
Avoid: photorealism, gradients, clutter, poster composition, speech bubbles
```

Do not ask imagegen to produce final ASCII characters. Image models can suggest pose and personality, but exact ASCII text should be authored as deterministic text so characters remain editable and animation-safe.

## Composition Rules

- Use real text in `<pre>` elements. Do not rasterize the animal unless the user explicitly asks for an image.
- Keep the animal compact: roughly 4-10 rows and 12-36 columns.
- Preserve monospacing with `font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`.
- Animate by stepping between complete ASCII frames. Avoid mutating text content during capture.
- Register a paused GSAP timeline in `window.__timelines["ascii-animal-title"]`.
- Use `window.__timelines["zoodex-animal-title"]` for ZooDex-generated compositions.
- Use finite repeat counts. Never use `repeat: -1`.
- Keep the root composition standalone: place the `data-composition-id` element directly in `<body>`, not inside a `<template>`.
- Build the hero frame first: animal centered above the heading, with stable dimensions so frame changes do not move layout.

## Art Direction

Aim for restrained, charming motion:

- Blink: switch eye characters for one or two frames.
- Bounce: move the whole animal wrapper by 4-10px.
- Tail or wing motion: change only a few characters between frames.
- Foot shuffle: alternate lower rows without changing the art bounding box.
- Fly or wave marks: place two or three small blue `<pre>` accents around the animal.
- Tongue, string, or object accent: add one orange accent when it helps sell the pose.
- Use animal-specific accents: bubbles for swimmers, dust for hoppers, trail marks for crawlers, air marks for flyers, snow/ice marks for penguins, sparkles for fantasy animals, and small object cues only when they fit.
- Assign restrained profile palettes: one primary animal color, one accent color, and one optional secondary color.

Avoid:

- Busy terminal rain, glitch walls, or decorative noise unless requested.
- Large ASCII murals that compete with the heading.
- Variable-width frame art that causes layout jitter.
- More than three accent colors.
- Rasterized text-art unless the final target specifically requires bitmap-only output.

## Resources

- `scripts/create-ascii-animal.mjs` - deterministic HyperFrames project generator.
- `scripts/create-ascii-gallery.mjs` - local HTML gallery/contact-sheet generator.
- `scripts/animal-library.mjs` - shared ASCII-only animal profile library with frames, colors, accent frames, motion type, and accent type.
- `references/animal-patterns.md` - frame design patterns and example animals.
