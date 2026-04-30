#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getAnimalProfile, getAnimalProfiles } from "./animal-library.mjs";

const args = parseArgs(process.argv.slice(2));
const output = args.output || "zoodex-gallery";
const outputDir = path.resolve(output);
const style = args.style || "zoodex-dark";
const featuredAnimals = [
  "frog",
  "cat",
  "dog",
  "bird",
  "rabbit",
  "owl",
  "fish",
  "turtle",
  "crab",
  "bee",
  "duck",
  "penguin",
];

await mkdir(outputDir, { recursive: true });
const profiles = selectProfiles(args);
await writeFile(path.join(outputDir, "index.html"), html(profiles, style, args), "utf8");
await writeFile(path.join(outputDir, "zoodex-ascii-zoo.txt"), textZoo(profiles), "utf8");

console.log(`Created ${outputDir}/index.html`);
console.log(`Created ${outputDir}/zoodex-ascii-zoo.txt`);
console.log("Open it locally or serve it with:");
console.log(`  cd ${shellQuote(outputDir)}`);
console.log("  python3 -m http.server 8124");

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

function selectProfiles(options) {
  if (options.featured) {
    return featuredAnimals.map((name) => getAnimalProfile(name));
  }

  const profiles = getAnimalProfiles();
  if (options["include-variants"]) {
    return profiles.flatMap((profile) => (
      profile.variants.map((variant) => ({ ...profile, frames: variant.frames, variant: variant.name }))
    ));
  }

  return profiles.map((profile) => getAnimalProfile(profile.name));
}

function html(profiles, style, options) {
  const isDark = ["zoodex-dark", "devday-dark"].includes(style);
  const cards = profiles.map((profile) => card(profile, options)).join("\n");
  const countLabel = options["include-variants"]
    ? `${profiles.length} animal variants`
    : `${profiles.length} ASCII animals`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>ZooDex ASCII Animal Gallery</title>
    <style>
      :root {
        --canvas: ${isDark ? "#050505" : "#ffffff"};
        --ink: ${isDark ? "#f7f7f2" : "#111111"};
        --muted: ${isDark ? "#98a6b5" : "#5f6368"};
        --panel: ${isDark ? "#0b1f33" : "#f7f7f2"};
        --line: ${isDark ? "#17344f" : "#e2ded4"};
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        padding: ${options.featured ? "48px" : "44px"};
        background: var(--canvas);
        color: var(--ink);
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      header {
        display: flex;
        align-items: end;
        justify-content: space-between;
        gap: 24px;
        margin-bottom: 32px;
      }

      h1 {
        margin: 0;
        font-size: clamp(42px, 6vw, 88px);
        font-weight: 560;
        line-height: 0.95;
        letter-spacing: 0;
      }

      .count {
        margin: 0;
        color: var(--muted);
        font: 500 14px/1.4 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        text-transform: uppercase;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(${options.featured ? "250px" : "280px"}, 1fr));
        gap: ${options.featured ? "16px" : "18px"};
      }

      .card {
        border: 1px solid var(--line);
        border-radius: 8px;
        padding: 20px;
        background: var(--panel);
      }

      .scene {
        display: grid;
        min-height: ${options.featured ? "190px" : "216px"};
        place-items: center;
        overflow: hidden;
        border-radius: 6px;
        background: ${isDark ? "#02070d" : "#ffffff"};
      }

      .frame {
        margin: 0;
        color: var(--ink);
        font: 650 ${options.featured ? "21px" : "23px"}/1.08 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        letter-spacing: 0;
        white-space: pre;
      }

      .name-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        margin-top: 14px;
      }

      h2 {
        margin: 0;
        font-size: 22px;
        font-weight: 560;
        text-transform: capitalize;
      }

      .swatches {
        display: flex;
        gap: 6px;
      }

      .swatch {
        width: 14px;
        height: 14px;
        border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
        border-radius: 50%;
        background: var(--color);
      }

      .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: 12px 0;
      }

      .tag {
        border: 1px solid var(--line);
        border-radius: 999px;
        padding: 4px 8px;
        color: var(--muted);
        font: 500 11px/1 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        text-transform: uppercase;
      }

      code {
        display: ${options.featured ? "none" : "block"};
        overflow-wrap: anywhere;
        color: var(--muted);
        font: 500 12px/1.45 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
      }
    </style>
  </head>
  <body>
    <header>
      <h1>ZooDex</h1>
      <p class="count">${countLabel} / profile-specific motion</p>
    </header>
    <main class="grid">
      ${cards}
    </main>
  </body>
</html>
`;
}

function card(profile, options) {
  const frame = escapeHtml(trimFrame(profile.frames[0]));

  return `<article
      class="card"
      data-animal="${escapeHtml(profile.name)}"
      data-motion="${escapeHtml(profile.motionType)}"
      data-accent="${escapeHtml(profile.accentType)}"
      style="--animal:${profile.color};--accent:${profile.accentColor};--secondary:${profile.secondaryColor}"
    >
      <div class="scene">
        <pre class="frame">${frame}</pre>
      </div>
      <div class="name-row">
        <h2>${escapeHtml(profile.name.replaceAll("-", " "))}</h2>
        <div class="swatches" aria-hidden="true">
          <span class="swatch" style="--color:${profile.color}"></span>
          <span class="swatch" style="--color:${profile.accentColor}"></span>
          <span class="swatch" style="--color:${profile.secondaryColor}"></span>
        </div>
      </div>
      <div class="tags">
        <span class="tag">${escapeHtml(profile.variant)}</span>
        <span class="tag">${escapeHtml(profile.motionType)}</span>
        <span class="tag">${escapeHtml(profile.accentType)}</span>
      </div>
      <code>node skills/ascii-animal-hyperframes/scripts/create-ascii-animal.mjs --animal ${escapeHtml(profile.name)} --variant ${escapeHtml(profile.variant)} --heading "ZooDex" --output zoodex-${escapeHtml(profile.name)}-${escapeHtml(profile.variant)}</code>
    </article>`;
}

function textZoo(profiles) {
  const blocks = profiles.map((profile) => (
    `${profile.name.toUpperCase()}\n${trimFrame(profile.frames[0])}`
  ));
  return `ZooDex ASCII Zoo\n${profiles.length} recognizable animals\n\n${blocks.join("\n\n")}\n`;
}

function trimFrame(frame) {
  return frame
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n");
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
