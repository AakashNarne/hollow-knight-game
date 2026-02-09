# Game Design Document (Condensed)

## High concept
A 2D pixel-art metroidvania with Hollow Knight-style exploration, combat, and atmosphere. The player rescues grubs throughout the world, but the final act reveals the grubs are a hive-mind threat. The endgame requires confronting and defeating the very creatures the player saved.

## Pillars
- **Tight movement** with precise jumps, dashes, and wall-clings.
- **Challenging combat** with telegraphed patterns and player mastery.
- **Exploration + secrets** rewarded through traversal upgrades.
- **Atmosphere** through music, lighting, and environmental storytelling.

## Player kit (baseline)
- **Basic attack:** quick slash (single-hit).
- **Movement:** walk, jump, wall cling, wall jump.
- **Abilities:** dash, double jump, ground slam, super dash.
- **Resource:** Soul-like meter used for healing and spells.
- **Healing:** channel to heal; interrupted by damage.
- **Spells:** ranged burst, area burst, and dash attack.

## Progression
1. **Early game:** basics (jump, slash, small dash).
2. **Mid game:** wall jump + ranged spell.
3. **Late game:** double jump + ground slam + super dash.
4. **End game:** gated areas open, grub hive and final boss.

## World structure
- **Hub area** connecting to biomes.
- **Biomes (example set):**
  - Fungal Deep (spores, vertical shafts)
  - Crystal Ruins (laser hazards, fragile platforms)
  - Forgotten Warren (enemy nests, tight tunnels)
  - Ashen Canopy (burning wind, falling debris)
  - Grub Hive (late-game revelation zone)

## Enemy tiers
- **Common:** basic melee/ ranged
- **Elite:** pattern-heavy, shields, ranged bursts
- **Boss:** multi-phase, area control, environmental hazards

## Boss roster (example)
- **Warden of Spores** (mid-boss, poison clouds)
- **Crystal Matron** (laser patterns, floor break)
- **Maw of the Warren** (burrow + surprise)
- **Ash Choir** (multi-entity boss)
- **Grub Chorus** (final boss, swarm-based phases)

## Narrative beats
1. **Call to action:** the player hears a quiet signal guiding them to rescue grubs.
2. **Rescue arc:** grubs are stored in a sanctuary; NPCs praise the rescues.
3. **Foreshadowing:** subtle inconsistencies, hive motifs, unsettling whispers.
4. **Reversal:** grubs merge into a chorus and turn on the player.
5. **Finale:** player enters the hive and defeats the Grub Chorus.

## Grub system (twist setup)
- Each rescued grub increments a hidden `grub.total` counter.
- Sanctuary visually changes as grubs accumulate (clusters, hum, glowing eyes).
- Final act requires all rescued grubs; missing grubs reduce final boss power (optional difficulty tuning).

## Charms system (optional but recommended)
- Equipable charms with cost points.
- Early charms: faster soul gain, longer dash, reduced knockback.
- Late charms: double hit, healing speed, bonus invulnerability frames.

## Save + map
- Benches used for save points, healing, and teleport anchors.
- Map reveals explored rooms; map upgrades add markers and auto-fill.

## Controls (GDevelop default target)
- **Move:** A/D or Left/Right
- **Jump:** Space
- **Attack:** J
- **Dash:** K
- **Spell:** L
- **Heal:** Hold H
