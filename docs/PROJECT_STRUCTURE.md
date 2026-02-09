# Project Structure (GDevelop)

This layout keeps scenes, external events, and assets organized for a full-size metroidvania.

## Root folders
- `assets/`
  - `art/characters/`
  - `art/enemies/`
  - `art/bosses/`
  - `art/environment/`
  - `art/ui/`
  - `audio/sfx/`
  - `audio/music/`
  - `fx/` (particles, shaders, etc.)
- `scenes/`
  - `hub/`
  - `biomes/`
  - `bosses/`
  - `cutscenes/`
  - `menus/`
- `events/`
  - `player/` (movement, combat, damage, etc.)
  - `enemies/`
  - `bosses/`
  - `ui/`
  - `systems/` (save, inventory, map, upgrades)
- `data/`
  - `enemies.json`
  - `bosses.json`
  - `items.json`
  - `dialogue.json`
  - `quests.json`
- `docs/`

## Naming conventions
- **Scenes:** `BiomeName_Area_##` (e.g., `FungalDeep_Area_01`)
- **External events:** `Player_Movement`, `Player_Combat`, `Boss_WeaverQueen`
- **Objects:** `Player`, `Enemy_GrubMutant`, `Boss_GrubChorus`
- **Variables:** `player.Health`, `player.Soul`, `player.Charms.*`

## GDevelop structure notes
- Use **External Events** for all shared logic.
- Use **Object Groups** for enemies and hazards.
- Use **Instance Variables** for per-enemy state.
- Keep **Scene Variables** for local triggers, gates, and puzzles.

## Required GDevelop extensions
- Platformer Character
- Advanced Sprite (if needed for complex animation states)
- Tween / Ease
- JSON Serialization (for save data and data-driven content)
