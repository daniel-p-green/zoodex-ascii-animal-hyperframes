#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getAnimalNames, getAnimalProfile, getAnimalProfiles, getAnimalVariants } from "./animal-library.mjs";

const args = parseArgs(process.argv.slice(2));

if (args.list) {
  console.log(getAnimalNames().join("\n"));
  process.exit(0);
}

if (args["list-variants"]) {
  const animal = (args.animal || "frog").toLowerCase();
  console.log(getAnimalVariants(animal).join("\n"));
  process.exit(0);
}

const heading = args.heading || "ZooDex";
const ratio = args.ratio || "16:9";
const duration = Number(args.duration || 8);
const style = args.style || "zoodex-dark";
const variantName = args.variant || "default";
const dimensions = ratio === "9:16"
  ? { width: 1080, height: 1920 }
  : { width: 1920, height: 1080 };

if (args["all-variants"]) {
  const rootDir = path.resolve(args.output || "zoodex-animal-variants");
  await mkdir(rootDir, { recursive: true });
  let count = 0;
  for (const baseProfile of getAnimalProfiles()) {
    for (const variant of getAnimalVariants(baseProfile.name)) {
      await writeProject({
        profile: getAnimalProfile(baseProfile.name, variant),
        projectDir: path.join(rootDir, `${baseProfile.name}-${variant}`),
        heading,
        duration,
        style,
        ...dimensions,
      });
      count += 1;
    }
  }
  console.log(`Created ${count} ZooDex variant projects in ${rootDir}`);
  process.exit(0);
}

if (args.all || args.batch) {
  const rootDir = path.resolve(args.output || "zoodex-animal-batch");
  await mkdir(rootDir, { recursive: true });
  for (const profile of getAnimalProfiles()) {
    await writeProject({
      profile: getAnimalProfile(profile.name, variantName),
      projectDir: path.join(rootDir, profile.name),
      heading,
      duration,
      style,
      ...dimensions,
    });
  }
  console.log(`Created ${getAnimalProfiles().length} ZooDex projects in ${rootDir}`);
  process.exit(0);
}

const animal = (args.animal || "frog").toLowerCase();
const profile = getAnimalProfile(animal, variantName);
const projectDir = path.resolve(args.output || `zoodex-${profile.name}-${profile.variant}`);

await writeProject({
  profile,
  projectDir,
  heading,
  duration,
  style,
  ...dimensions,
});

console.log(`Created ${projectDir}`);
console.log("Next:");
console.log(`  cd ${shellQuote(projectDir)}`);
console.log("  npx hyperframes lint");
console.log("  npx hyperframes inspect --samples 12");
console.log("  npx hyperframes preview --port 3002");
console.log("  npx hyperframes render --quality standard --output renders/zoodex-animal.mp4");

async function writeProject({ profile, projectDir, heading, duration, style, width, height }) {
  await mkdir(path.join(projectDir, "renders"), { recursive: true });
  await writeFile(path.join(projectDir, "DESIGN.md"), designMarkdown(profile, style), "utf8");
  await writeFile(path.join(projectDir, "index.html"), html({
    profile,
    duration,
    heading: escapeHtml(heading),
    height,
    style,
    width,
  }), "utf8");
}

function parseArgs(argv) {
  const parsed = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith("--")) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith("--")) {
      parsed[key] = true;
    } else {
      parsed[key] = next;
      i += 1;
    }
  }
  return parsed;
}

function designMarkdown(profile, style) {
  const isDark = ["zoodex-dark", "devday-dark"].includes(style);
  return `# ZooDex ${titleCase(profile.name)} Design

## Style Prompt

Sparse ZooDex ASCII title-card composition with a compact ${profile.color} ASCII ${profile.name} above the headline, animal-specific ${profile.accentType} accents, generous negative space, and precise typographic spacing.

## Colors

- Canvas: ${isDark ? "#050505" : "#ffffff"}
- Ink: ${isDark ? "#d8e9ff" : "#111111"}
- Animal: ${profile.color}
- Accent: ${profile.accentColor}
- Secondary: ${profile.secondaryColor}

## Motion

- Animal motion: ${profile.motionType}
- Accent behavior: ${profile.accentType}
- Shape variant: ${profile.variant}

## What NOT to Do

- Do not use gradients, terminal-rain effects, or noisy glitch animation.
- Do not let frame changes resize or shift the layout.
- Do not add image assets for the animal.
- Do not overcrowd the hero; keep the ASCII scene smaller than the heading.
`;
}

function html({ profile, duration, heading, height, style, width }) {
  const frameWidth = Math.max(...profile.frames.map((frame) => frame.split("\n")[0].length));
  const frameHeight = profile.frames[0].split("\n").length;
  const isPortrait = height > width;
  const isDark = ["zoodex-dark", "devday-dark"].includes(style);
  const canvas = isDark ? "#050505" : "#ffffff";
  const ink = isDark ? "#d8e9ff" : "#111111";
  const muted = isDark ? "#92a4b8" : "#565656";
  const frameMarkup = profile.frames.map((frame, index) => (
    `            <pre class="ascii-frame" data-frame="${index}">${escapeHtml(frame)}</pre>`
  )).join("\n");
  const accentMarkup = profile.accentFrames.map((accentFrame, index) => (
    `          <pre class="accent accent-${escapeHtml(accentFrame.colorRole)} accent-${index}" style="left:${accentFrame.left}%;top:${accentFrame.top}%">${escapeHtml(accentFrame.text)}</pre>`
  )).join("\n");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>ZooDex ${escapeHtml(titleCase(profile.name))} ${escapeHtml(titleCase(profile.variant))}</title>
    <style>
      html,
      body {
        width: 100%;
        height: 100%;
        margin: 0;
        background: ${canvas};
      }

      #zoodex-animal-title {
        position: relative;
        width: ${width}px;
        height: ${height}px;
        overflow: hidden;
        background: ${canvas};
        color: ${ink};
      }

      .scene-content {
        box-sizing: border-box;
        display: flex;
        width: 100%;
        height: 100%;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: ${isPortrait ? 46 : 36}px;
        padding: ${isPortrait ? "170px 84px" : "96px 160px"};
      }

      .ascii-scene {
        position: relative;
        width: ${isPortrait ? 320 : 360}px;
        height: ${isPortrait ? 230 : 236}px;
        will-change: transform, opacity;
      }

      .animal-wrap {
        position: absolute;
        left: 50%;
        top: 50%;
        width: min-content;
        min-width: ${frameWidth}ch;
        min-height: ${frameHeight}em;
        color: ${profile.color};
        filter: drop-shadow(0 12px 26px rgba(0, 0, 0, ${isDark ? "0.22" : "0.08"}));
        transform: translate(-50%, -34%);
        will-change: transform, opacity;
      }

      .ascii-frame {
        position: absolute;
        inset: 0;
        margin: 0;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        font-size: ${isPortrait ? 38 : 34}px;
        font-weight: 650;
        line-height: 1.02;
        letter-spacing: 0;
        white-space: pre;
        opacity: 0;
      }

      .ascii-frame:first-child {
        position: relative;
        opacity: 1;
      }

      .accent {
        position: absolute;
        margin: 0;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        font-size: ${isPortrait ? 23 : 20}px;
        font-weight: 650;
        line-height: 1;
        letter-spacing: 0;
        white-space: pre;
        will-change: transform, opacity;
      }

      .accent-accent {
        color: ${profile.accentColor};
      }

      .accent-secondary {
        color: ${profile.secondaryColor};
      }

      .accent-blue {
        color: ${profile.accentColor};
      }

      .accent-orange {
        color: ${profile.secondaryColor};
      }

      .meta {
        margin: 0;
        color: ${muted};
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        font-size: ${isPortrait ? 20 : 18}px;
        line-height: 1.4;
        letter-spacing: 0;
        text-transform: uppercase;
      }

      h1 {
        max-width: ${isPortrait ? 900 : 1280}px;
        margin: 0;
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: clamp(72px, ${isPortrait ? "10vw" : "7vw"}, ${isPortrait ? "132px" : "148px"});
        font-weight: 520;
        line-height: 0.96;
        letter-spacing: 0;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div
      id="zoodex-animal-title"
      data-composition-id="zoodex-animal-title"
      data-width="${width}"
      data-height="${height}"
      data-start="0"
      data-duration="${duration}"
      data-track-index="0"
    >
      <main class="scene-content">
        <div
          class="ascii-scene"
          data-motion="${escapeHtml(profile.motionType)}"
          data-accent="${escapeHtml(profile.accentType)}"
          aria-label="Animated ASCII ${escapeHtml(profile.name)}"
        >
${accentMarkup}
          <div class="animal-wrap">
${frameMarkup}
          </div>
        </div>
        <p class="meta">ZooDex / ${escapeHtml(profile.name)} / ${escapeHtml(profile.variant)}</p>
        <h1>${heading}</h1>
      </main>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <script>
      window.__timelines = window.__timelines || {};

      const duration = ${JSON.stringify(duration)};
      const frameDuration = 0.2;
      const motionType = ${JSON.stringify(profile.motionType)};
      const accentType = ${JSON.stringify(profile.accentType)};
      const frames = gsap.utils.toArray(".ascii-frame");
      const accents = gsap.utils.toArray(".accent");
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.out" },
      });

      tl.from(".ascii-scene", { y: 18, opacity: 0, duration: 0.42 }, 0);
      tl.from(".meta", { y: 14, opacity: 0, duration: 0.36 }, 0.12);
      tl.from(".accent", { opacity: 0, scale: 0.85, stagger: 0.08, duration: 0.3 }, 0.18);
      tl.from("h1", { y: 34, opacity: 0, duration: 0.62 }, 0.24);

      frames.forEach((frame, index) => {
        tl.set(frame, { opacity: index === 0 ? 1 : 0 }, 0);
      });

      const frameStart = 0.55;
      const cycles = Math.ceil((duration - frameStart - 0.7) / (frames.length * frameDuration));
      for (let cycle = 0; cycle < cycles; cycle += 1) {
        frames.forEach((frame, index) => {
          const t = frameStart + ((cycle * frames.length + index) * frameDuration);
          tl.set(frames, { opacity: 0 }, t);
          tl.set(frame, { opacity: 1 }, t);
        });
      }

      applyAnimalMotion(tl, motionType, duration);
      applyAccentMotion(tl, accentType, duration, accents);

      tl.to([".ascii-scene", ".meta", "h1"], {
        opacity: 0,
        y: -18,
        duration: 0.45,
        stagger: 0.04,
        ease: "power2.in",
      }, duration - 0.55);

      window.__timelines["zoodex-animal-title"] = tl;

      function repeatFor(totalDuration, cycleDuration) {
        return Math.max(0, Math.ceil(totalDuration / cycleDuration) - 2);
      }

      function applyAnimalMotion(timeline, type, totalDuration) {
        const repeatFast = repeatFor(totalDuration, 0.72);
        const repeatMed = repeatFor(totalDuration, 0.95);
        const repeatSlow = repeatFor(totalDuration, 1.4);
        const start = 0.62;

        if (["hop", "bounce"].includes(type)) {
          timeline.to(".animal-wrap", { y: -14, duration: 0.32, repeat: repeatFast, yoyo: true, ease: "sine.inOut" }, start);
        } else if (["tail-flick", "tail-wag", "wiggle"].includes(type)) {
          timeline.to(".animal-wrap", { rotation: 2.5, x: 5, duration: 0.42, repeat: repeatMed, yoyo: true, ease: "sine.inOut" }, start);
        } else if (["wing-flap", "flutter"].includes(type)) {
          timeline.to(".animal-wrap", { y: -8, scaleX: 1.04, duration: 0.22, repeat: repeatFast + 2, yoyo: true, ease: "sine.inOut" }, start);
        } else if (["swim", "float"].includes(type)) {
          timeline.to(".animal-wrap", { x: 12, y: -7, duration: 1.1, repeat: repeatSlow, yoyo: true, ease: "sine.inOut" }, start);
        } else if (["crawl", "scurry", "scuttle", "slither", "slide"].includes(type)) {
          timeline.to(".animal-wrap", { x: 14, duration: 0.72, repeat: repeatMed, yoyo: true, ease: "steps(2)" }, start);
        } else if (type === "waddle") {
          timeline.to(".animal-wrap", { x: 7, rotation: 3, duration: 0.42, repeat: repeatMed, yoyo: true, ease: "sine.inOut" }, start);
        } else if (["stomp", "prance"].includes(type)) {
          timeline.to(".animal-wrap", { y: -9, rotation: -1.5, duration: 0.36, repeat: repeatMed, yoyo: true, ease: "power1.inOut" }, start);
        } else if (["head-bob", "peck", "chew", "slow-wave"].includes(type)) {
          timeline.to(".animal-wrap", { y: -5, rotation: -1.5, duration: 0.7, repeat: repeatSlow, yoyo: true, ease: "sine.inOut" }, start);
        } else {
          timeline.to(".animal-wrap", { y: -5, duration: 0.9, repeat: repeatSlow, yoyo: true, ease: "sine.inOut" }, start);
        }
      }

      function applyAccentMotion(timeline, type, totalDuration, targets) {
        const repeatFast = repeatFor(totalDuration, 0.72);
        const repeatMed = repeatFor(totalDuration, 1);
        const repeatSlow = repeatFor(totalDuration, 1.4);
        const start = 0.58;

        if (!targets.length) return;

        if (["flies", "air", "pollen", "sparkle", "night", "signal"].includes(type)) {
          timeline.to(targets, { x: (i) => i % 2 ? -14 : 16, y: (i) => i % 2 ? 6 : -5, duration: 0.7, repeat: repeatFast, yoyo: true, stagger: 0.08, ease: "sine.inOut" }, start);
        } else if (["bubbles", "spout"].includes(type)) {
          timeline.to(targets, { y: -22, opacity: 0.35, duration: 1, repeat: repeatMed, yoyo: true, stagger: 0.12, ease: "sine.out" }, start);
        } else if (["tongue", "bone"].includes(type)) {
          timeline.fromTo(targets, { scaleX: 0.78 }, { scaleX: 1.05, duration: 0.24, repeat: repeatFast, yoyo: true, transformOrigin: "left center", ease: "steps(1)" }, start);
        } else if (["dust", "sand", "trail", "grass", "mud", "grain", "splash", "ripples"].includes(type)) {
          timeline.to(targets, { x: -8, opacity: 0.45, duration: 0.65, repeat: repeatMed, yoyo: true, stagger: 0.1, ease: "sine.inOut" }, start);
        } else {
          timeline.to(targets, { scale: 1.12, opacity: 0.7, duration: 0.8, repeat: repeatSlow, yoyo: true, stagger: 0.08, ease: "sine.inOut" }, start);
        }
      }
    </script>
  </body>
</html>
`;
}

function titleCase(value) {
  return String(value)
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function shellQuote(value) {
  return `'${String(value).replaceAll("'", "'\\''")}'`;
}
