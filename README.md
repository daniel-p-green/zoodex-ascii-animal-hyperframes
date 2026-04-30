# ZooDex ASCII Animal HyperFrames

A Codex skill for generating animated ASCII animal title-card compositions as HyperFrames projects.

The main skill lives at `skills/ascii-animal-hyperframes/` and includes deterministic scripts for:

- creating one ASCII animal HyperFrames project
- generating every bundled animal
- generating every animal variant
- building a local HTML gallery/contact sheet

## Quick Start

```bash
node skills/ascii-animal-hyperframes/scripts/create-ascii-animal.mjs \
  --animal frog \
  --heading "ZooDex" \
  --output zoodex-frog \
  --ratio 16:9 \
  --duration 8 \
  --style zoodex-dark
```

Then validate the generated project:

```bash
cd zoodex-frog
npx hyperframes lint
npx hyperframes inspect --samples 12
npx hyperframes preview --port 3002
```

## Gallery

```bash
node skills/ascii-animal-hyperframes/scripts/create-ascii-gallery.mjs \
  --output zoodex-gallery \
  --style zoodex-dark
```

## Skill

See `skills/ascii-animal-hyperframes/SKILL.md` for the full workflow, composition rules, art direction, and rendering commands.
