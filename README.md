# Nobody to Noble

A pixel-art rags-to-riches life sim. You start as a nobody with 3 coins and a straw bed, and climb the social ranks: Peasant → Freeman → Guildsman → Burgher → Knight → Lord → Noble.

## Prototype 1 (this build)

- One village to walk around, top-down
- Five jobs, each with a boss you must talk to for hiring, three job titles to be promoted through, and a skill it raises:
  - Bram: haul crates from the docks to the warehouse (Strength)
  - Old Mae: fish off the pier (Fishing)
  - Odo: shovel muck, later groom horses (Husbandry)
  - Hew: chop trees and stack logs (Woodcraft)
  - Greta: wash dishes, later cook stew in the inn kitchen (Cooking)
- One job at a time as a Peasant, two as a Freeman
- Friendships with 8 villagers: daily chats with lines that change as you grow closer, gifts with loves and hates, hearts that unlock promotions
- Detailed pixel art: outlined, shaded characters and horses, layered trees, shingled and timber-framed buildings, grass edges, deep water with lily pads
- Weather each day (clear, rain, fog), butterflies by day and fireflies at night
- Daily villager requests on the notice board for coins and friendship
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

## Act 2: the climb to Noble
- **East district:** Guild Hall, Library, Smithy, market stalls, farm field, the old mine, and new houses for Tilda, Pell and Mae.
- **Five guilds** (60c dues; joining makes a Freeman a Guildsman):
  - Merchant: buy and sell grain, cloth, spice and wine with Fen. Prices change daily.
  - Craftsman: forge timing minigame at the Smithy anvil.
  - Adventurer: fight slimes in the old mine. The Slime King appears once a week.
  - Scholar: copy manuscripts at the Library with an arrow-key minigame.
  - Farmer: plant, water and harvest turnips, wheat and pumpkins.
- **Ranks:** Peasant → Freeman → Guildsman → Burgher → Knight → Lord → Noble, all handled at the Reeve's Hall. The last step is buying Hollowmere Castle from Steward Aldric.
- **Property:** Riverside Cottage (200c), Market Townhouse (600c), Hollowmere Manor (2000c), Hollowmere Castle (5000c). Each has a better bed and more comfort.
- **Seasons:** four 7-day seasons with tinted trees and winter snow.
- **Aging and inheritance:** one year per week of play. From age 55 your character may die and an heir takes over, and you can retire from 40.
- **Rivals:** Edric Vane and Maude Thorne climb the ranks too. If one reaches Lord first, the castle costs more.
- **Random events:** grain barge, market day, festival, sick horse, thief, lost purse, storm.
