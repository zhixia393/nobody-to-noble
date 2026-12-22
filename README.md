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

## Act 3: a longer life
- **Quest journal (J):** the 14-chapter "Hollowmere Chronicle" story plus 20 side quests from villagers, with progress tracking. The story ends with the Legend of Hollowmere finale.
- **The deep mine:** 20 floors with tougher slimes, copper, iron, gold and gem ore, a ladder down when a floor is clear, and a mine cart to floors 5, 10, 15 and 20. The Slime King lives on floor 10 and the Deep Wyrm on floor 20.
- **The lost charter:** three hidden pages (mine floor 15, the legendary Hollowmere Pike, and the Library archives).
- **12 kinds of fish** that change with season, weather and time of day, plus your own rod from Mae.
- **Crafting at Brannoc's:** swords, a miner's lantern, a fishing reel, gold rings and horseshoes made from ore.
- **Marriage and children:** propose with a gold ring at 8 hearts. Your spouse helps every morning, and your eldest child becomes your heir.
- **Village works:** fund 7 projects (lamps, school, market, chapel, harbor, walls, a statue of you), each with a lasting bonus.
- **Seasonal festivals:** Flower Dance, Fishing Derby, Harvest Fair and Midwinter Feast, plus new random events.
- **30 achievements**, ready to map to Steam achievements later.

## Release polish (v0.5)
- **Music:** original procedural chiptune with separate tunes for the title screen, day, night, indoors, the mine, festivals and noble halls.
- **Pause menu (Esc or P, or the Menu button):** resume, journal, book, settings, how to play, save and quit to title.
- **Settings:** music volume, sound effects volume, large text, fullscreen. Saved per device.
- **Controller support:** any standard gamepad (Xbox, PlayStation, Steam Deck). A = use, B = back, X = book, Y = journal, Start = menu.
- **Offline fonts:** Pixelify Sans and Atkinson Hyperlegible are embedded in index.html (both SIL Open Font License 1.1), so the game needs no internet.

## Desktop build for Steam
1. Install Node.js, then run `npm install` in this folder.
2. `npm start` opens the game as a desktop app (F11 toggles fullscreen).
3. `npm run dist` builds Windows, Mac and Linux folders with electron-builder.
4. Once Steam gives you an app id, set `STEAM_APP_ID` and create achievements in Steamworks with these API names (uppercase):
   WAGE, FREEMAN, GUILD, HOUSE, KNIGHT, NOBLE, RICH, FRIEND, POPULAR, MARRIED, PARENT, HEIR, ANGLER, ALLFISH, PIKE, DEEP10, DEEP20, KING, WYRM, SLIMES, ORE, BLADE, MASTER, BUILDER, ALLBUILT, CHARTER, HELPER, CASTLE, OLD, LEGEND.
   The game unlocks them automatically through `desktop/preload.js`.

## Demo and store assets (v0.5)
- **Demo:** open `index.html?demo` to play the free demo (the first 14 in-game days, ending with a wishlist message). The save carries over to the full game. For a demo desktop build, set `window.NOBODY_DEMO = true` before the game script.
- **Store images:** `store/` holds every Steam capsule and library image at the required sizes, plus six 1920x1080 screenshots. They are made from the game's own art with `store/compose.html` (pass `?w=..&h=..&bg=src/...`), so they are a solid placeholder until a pixel artist paints final capsule art.
- **Desktop app:** tested with Electron 33 on Linux. The game launches, the Steam bridge loads, and saves persist after closing and reopening.

## Version 1.0: full playtest and Windows build

**Scripted playtest.** `tools/playtest/bot.js` plays the real game loop from Peasant to Noble (real update steps, real menus, walking time from path lengths, human-like mini-game timing). `mkbot.py` makes a test copy and `runbot.js <guild> <days>` runs it. Measured bot time to Noble, December 2026:

| Path | Freeman | Guildsman | Burgher | Knight | Lord | Noble |
|---|---|---|---|---|---|---|
| Craft (forge) | 0.8 h | 1.0 h | 1.3 h | 2.6 h | 3.7 h | **7.5 h** (day 78) |
| Adventure (mine) | 0.8 h | 0.9 h | 1.2 h | 2.1 h | 3.3 h | **4.7 h** (day 75) |

The bot never wastes a step and skips the story, side quests, decorating and fishing, so a person should take roughly 1.5 to 2.5 times longer. That is an estimate, not a measurement. Fun and clarity can only be judged by real players.

**Balance changes from the playtest:** inn food is limited per day (2 bread, 1 stew), forge and copying pay less, reputation from chores is a chance instead of every time, a gentler XP curve, estates cost 300 / 1,000 / 5,000 / 15,000, Lord needs Master in your guild plus one village work, Noble needs the castle, 5 close friends, 350 rep and 3 village works, the mine cart can return you to your deepest floor, and Brannoc sells ore so non-miners can fund village works. Freeman now counts every skill, not only the first three.

**Windows build.** `node tools/build-windows.mjs electron-v33-win32-x64.zip out/` makes a ready-to-run folder and zip (no installer, no Wine). It renames the exe, sets the icon from `desktop/icon.ico`, and writes version details. Unzipped size is about 270 MB; memory use while playing is about 400 MB (measured on Linux Electron). The build is not code-signed, so Windows SmartScreen shows a warning the first time (More info, then Run anyway). Steam builds avoid most of this.

**Store screenshots** are taken from the bot's real saves by `tools/playtest/store-screenshots.js`.
