# Nobody to Noble

A pixel-art rags-to-riches life sim. You start as a nobody with 3 coins and a straw bed, and climb the social ranks: Peasant → Freeman → Guildsman → Burgher → Knight → Lord → Noble.

## Prototype 1 (this build)

- One village to walk around, top-down
- Three starter jobs, each paying coins and raising a skill:
  - Haul crates from the docks to the warehouse (Strength)
  - Fish off the pier and sell to Old Mae (Fishing)
  - Shovel muck and groom horses at the stable (Husbandry)
- Day/night cycle with energy; eat at the inn, sleep before 2 am or pass out
- Random starting life: Orphan, Farmhand's kid or Disgraced squire, each with a perk
- Walk inside the inn, Reeve's Hall, warehouse, your lean-to and your rented room
- Decorate your home: buy furniture (beds, rugs, tables, candles, plants, shelves, paintings), place and move it, repaint walls and change floors. Comfort gives bonus energy when you wake, and better beds restore more
- Rent a room at the inn, then swear the Freeman's oath at the Reeve's Hall
- Auto-saves in the browser

## How to play

Open `index.html` in any modern browser. No install, no build step.

Controls: WASD or arrow keys to move, E or Space to use, L to open your book. On a phone, use the on-screen buttons (landscape works best).

## Tech and the road to Steam

The game is plain HTML5 Canvas and JavaScript in a single file, with all pixel art drawn in code (no image assets yet). That keeps it playable from a link today, and it can be wrapped as a Windows, Mac and Linux desktop app for Steam later with Electron or Tauri plus the Steamworks SDK (for example via steamworks.js), without rewriting the game.

Before a Steam release, the Pixelify Sans font (Open Font License) should be bundled locally instead of loaded from Google Fonts.
