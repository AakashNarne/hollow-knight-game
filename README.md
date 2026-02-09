# Hollow Knight-Style GDevelop Project

This repo defines the structured plan and content for a full 2D pixel-art metroidvania inspired by *Hollow Knight*, with a distinct story twist where rescued grubs ultimately turn on the player as the endgame reveal.

## Project goals
- Match Hollow Knight-style movement, combat, and exploration feel.
- Build a full-length game with a world-sized scope (multiple biomes, bosses, and upgrades).
- Use GDevelop for rapid iteration and production.

## Repository structure
- `docs/PROJECT_STRUCTURE.md` — folder layout, naming conventions, and file organization.
- `docs/GAME_DESIGN.md` — detailed systems, progression, bosses, items, and narrative beats.
- `docs/PRODUCTION_PLAN.md` — milestone-based production roadmap tailored to GDevelop.
- `index.html`, `src/` — a minimal movement prototype to validate player feel.

## Movement prototype (current)
The prototype uses a simple square to validate movement, gravity, and jumping. It now includes a keybind panel so you can remap movement and jump controls. This will be reimplemented in GDevelop once the mechanics feel right.

### Run locally
```bash
cd /path/to/hollow-knight-game
python -m http.server 8000
```

Then open <http://localhost:8000/index.html>. If you see a directory listing, the server is running from the wrong folder—make sure you `cd` into this repo first.

### Python + web server prototype (Brython)
If you want a Python-driven version that still runs in the browser, use the Brython prototype:

```bash
cd /path/to/hollow-knight-game
python -m http.server 8000
```

Then open <http://localhost:8000/python_web/index.html>.

## Next steps
1. Mirror the movement values in GDevelop events.
2. Add collision tiles and a placeholder level layout.
3. Build the first vertical slice (movement, combat, one biome, one boss).
4. Expand into full-world production following `docs/PRODUCTION_PLAN.md`.
