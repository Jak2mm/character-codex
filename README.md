# Character Codex

A free, open-source character sheet app for tabletop roleplaying games built on open rules documents. It runs in your web browser, installs as an app (Windows, Mac, Android, iPhone), and saves your characters on your own device.

Each character is made with **one ruleset, chosen when you create it**. The **3.5 System Reference Document** is fully supported today. The **5th edition SRD 5.1** is next, then **Pathfinder 1st edition** rules and the **3.0 SRD**. Homebrew can be added to any ruleset.

Character Codex grew out of the [3.5 Character Codex](https://github.com/Jak2mm/the-3.5-Character-Codex-contributors). If you used the original in the same browser, your characters are copied across the first time you open this one; the original keeps its own copies.

**Use it:** open `index.html`, or the GitHub Pages link for this repository (see [Hosting it](#hosting-it)).

## Features (3.5 SRD ruleset)

- **Character sheet** laid out like the classic 3.5 record sheet. Ability scores (choose a point-buy total from 22 to 40, rolled 4d6 scores, or Unlocked for house rules; the app enforces costs and limits, and adds one level-up point at every 4th character level), racial adjustments, base attack bonus, saves, AC (normal, touch and flat-footed), grapple and initiative all calculate automatically, and multiclassing is supported.
- **Customise sheet.** On the Character tab, choose **Customise sheet** to move sections up or down, switch them between half and full width, or hide ones you don't need (for example saving throws). Any section can also be collapsed with the ▾ button in its title bar. Each character keeps its own layout, hidden sections still count in every calculation, and **Reset to standard** puts everything back.
- **Hover references.** Hover over (or tap) any ability, skill, feat, spell, condition, race, class feature or item to read its SRD rules text.
- **Dropdown pickers** with search and a preview pane: all 11 core classes and 15 prestige classes, 7 races, 36 skills, 110 feats, 605 spells, 37 conditions, 83 weapons, 21 armors and shields, 155 pieces of gear and 382 magic items.
- **Gear slots.** Head, eyes, neck, torso, body (robe or armor), waist, shoulders, arms/wrists, hands, two rings, feet, plus a held shield. Each slot holds one item, and equipping a new one swaps the old one into your pack. The picker only shows items that fit the slot. Armor in the body slot and a shield in the shield slot set your AC, max Dex and penalties. Worn items apply their stat bonuses (with stacking warnings), special abilities and spells.
- **Wielding and ammunition.** Each attack shows whether it's in your main hand, off hand or both hands, or not equipped. The hand rules are enforced: you have two hands, a shield (except a buckler) takes one, and two-handed weapons, bows and light or heavy crossbows take both. Off-hand attacks get ½ Str to damage, and a two-weapon fighting toggle applies the SRD penalties (including light off-hand weapons and the Two-Weapon Fighting feats). Bows, crossbows and slings pick their ammunition from your items, and each attack roll uses one.
- **Bonus types and stacking.** Worn magic items, common feats, racial traits, class features, skill synergies, and active spells and conditions apply their typed bonuses automatically. Bonuses of the same type (enhancement, deflection, resistance and so on) don't stack, following the SRD's *Combining Magical Effects* rules. Dodge, circumstance, racial and untyped bonuses do stack. A pop-up warns you when a new bonus is overlapped.
- **Where every number comes from.** Hover (or tap, on a phone) any total — ability scores and modifiers, AC, touch and flat-footed AC, saves, initiative, speed, grapple, base attack, hit points, attack and damage, skills, skill points, feats and spells per day — to see each part that adds up to it, including bonuses that don't stack. You can edit or add bonuses on any item, effect or custom library entry.
- **Prestige (specialised) classes.** All 15 SRD prestige classes. A prestige class appears in the Class dropdown once your character meets its requirements (race, alignment, base attack bonus, skill ranks, feats, spellcasting level, languages). Classes that add "+1 level of existing spellcasting class" raise the spells per day of the class you choose. **Rules Lookup → Prestige classes** lists every one with a short description and each requirement marked ✓, ✗ or ? (for things like "must have killed someone" that only your DM can confirm), plus the full table and features.
- **Companions.** Under **Character → Companions**, add an animal companion (all SRD choices, including the higher-level alternatives), a familiar or a paladin's special mount. Their Hit Dice, natural armor, ability scores, attacks, saves and special abilities (link, share spells, evasion and so on) are worked out from the SRD tables for your druid, ranger, sorcerer/wizard or paladin level. A familiar's gift to you (for example a toad's +3 hit points) is added to your sheet, and you can switch it off while the familiar is more than a mile away. You can also add any animal unchanged, or a custom companion with stats you type in. Each one has a picture, current HP, tricks, notes and an **Add to initiative** button.
- **Skills and feats.** Class skills are marked, with max ranks and a skill-point counter. Craft, Knowledge, Perform and Profession support multiple specialties.
- **Spells.** Spells per day include bonus spells and cleric domain slots, with save DCs for each spell level. You can track prepared spells or spells known, tick off used slots, and rest to restore them.
- **Menu.** Every page is listed in a sidebar that you can hide with the ☰ button. Character and Notes expand to show their sections (Companions; Game Notes, Players, NPCs, Locations, Factions, Maps). On a phone the menu slides in over the page.
- **Full or Compact panels.** Ability scores, Combat, Saving throws, Gear and Attacks can each be shown Full (everything, for setting up), Compact (big numbers in boxes for play: compact Gear lists only what you're wearing, compact Combat has hit points with Damage/Heal and boxes for AC, touch, flat-footed, initiative, speed, base attack and grapple) or hidden. Switch with the Full / Compact buttons in a panel's title bar, or in Customise sheet.
- **Attack options.** Combat & Effects lists the situational modifiers your character can use and adds them to every attack, damage and AC number while they're on: flanking, higher ground, charging, fighting defensively, total defense, shooting into melee, sneak attack (rogues), smite evil (paladins), and feats such as Power Attack, Combat Expertise, Point Blank Shot and Rapid Shot. Options that last a round switch off when the round moves on.
- **Who has what.** Each combatant in the initiative order has an Effects menu to put spells and conditions on them, and shows what's on them. Every spell and condition shows who it's on (Change ▾ to edit). Each cast is tracked separately, so the same spell cast on two people in different rounds counts down on its own. Only effects on your own character change your sheet.
- **Quick add to initiative.** Typing a name suggests your character, your companions, Players and NPCs; pick one and Add rolls their initiative with the right modifier if you leave Init empty.
- **Magic ammunition.** The ammo row on a bow, crossbow or sling sets the ammunition's enhancement (+1 to +5) and special ability (flaming, frost, shock…). Attack and damage use the better of the weapon's and the ammunition's enhancement, energy dice are added to damage, and Flame Arrow (cast, or applied as an oil) adds +1d6 fire while it lasts. In the Custom Library you can also make your own ammunition (kind: Ammunition) with a type, bundle size, enhancement, special abilities and extra damage.
- **Attacks of opportunity.** One per round, or 1 + Dex modifier with Combat Reflexes. The button rolls your main melee attack and the count resets each round.
- **Companions as boxes.** Each companion has Companion, Combat, Ability scores, Saving throws, Attacks, Gear and Skills & feats boxes, each Full, Compact or hidden, with rollable attacks, saves and checks and its own Damage/Heal. Add one to initiative and its boxes also appear at the bottom of Combat & Effects under its name.
- **Specialist wizards.** Choose a specialty school and prohibited schools on the Spells page: you get one extra prepared spell of your school at every spell level, and prohibited-school spells can't be learned, prepared or cast (while the limit is on).
- **Spell damage at a glance.** Spells that deal damage or heal show the damage type (fire, cold, acid, electricity, sonic, force, negative energy…), the dice at your caster level (click to roll), touch attack and saving throw. Magic Missile and Scorching Ray show how many missiles or rays you get at your caster level.
- **Prepared spell limit.** Prepared casters can only prepare as many spells at each level as they have spell slots (a cleric's domain slot takes only domain spells); each slot box shows how many are prepared. Untick **Limit prepared spells to slots** on the Spells page for house rules or a specialist wizard's extra slot.
- **Long rest.** The button under the round box takes a night's rest by the 3.5 rules: heals 1 hit point per level, clears nonlethal damage, restores spell slots, prepared spells and per-day item uses, ends timed effects, fatigue and the encounter. It shows what will change before you confirm. (Short rests will come with the 5e ruleset.)
- **Combat and effects.** Everything for your turn on one page, every box full width and each switchable between Full and Compact: under the round counter, effects and initiative it shows your full Combat panel, saving throws, attacks, and your spell slots with the spells you have prepared (or know, for spontaneous casters) ready to cast. Initiative order, a turn and round counter (the round box at the top shows the round number beside who is up now and who is next, with a **Next turn** button that moves on to the next round after the last combatant), and active spells and conditions. Casting a spell with a duration starts a countdown automatically, based on caster level. Each new round ticks every effect down by one.
- **Items.** An inventory with locations (worn, carried, backpack, mount, stored), coins, total weight and light, medium or heavy load from your Strength and size. Tick **Ignore all weight** if your table doesn't track encumbrance.
- **Themes (Options page).** Each character can have its own look: 20 ready-made themes (one for every class and race, plus Classic and Old parchment), or your own colours. Choose title and text fonts, a box border and a title style. **Backgrounds:** every theme except Classic has a painted background, and you can use any of them with any theme, pick None, or upload your own picture. **Box opacity** sets how much of the background shows through the boxes (on phones boxes stay solid). Colours are checked automatically, and text colours adjust with the background and box opacity, so text stays easy to read in light and dark mode. Painted backgrounds live in `src/art/` (one JPEG per theme, built into the page).
- **Picture framing.** Pictures of NPCs, players, locations, factions and companions stay square; **Adjust** lets you drag and zoom to choose which part shows (a face from a full-body picture, say). Tall or wide pictures open the framing box when you add them.
- **Notes and quests.** Searchable session notes (text boxes keep the size you give them, and grow as you type), and quests with objectives, progress bars and status (coloured: Active blue, On hold grey, Completed green, Failed red). The Notes tab also holds **Quests, Players, NPCs, Locations, Factions, Religions, Key Items and Maps**, chosen from the titles at the top of the tab. Menus are in alphabetical order, links stay coloured while you edit a note, and every page remembers where you were.
- **Players.** Track the other characters in your party: who plays them, race, class, party role, how you feel about them, your opinion, stats as you learn them, and a dated log.
- **NPCs, Locations and Factions.** Each one has a picture, details, a description and a dated "What you've learned" log you add to over time. NPCs also have stats you fill in as you learn them, an attitude, status, location and faction, plus an **Add to initiative** button. Locations can sit inside other locations. Factions have a leader, headquarters, goals and members. Their names become links anywhere you mention them in notes, quests or logs: hover for a summary, or click to open it. Type `#` in any note to pick a name from a list (`#npc`, `#loc`, `#fac`, `#player`, `#map`, or `#` plus the start of a name); you can also add a new NPC, location, faction or player straight from the list.
- **Religions.** Gods, faiths and cults with title, alignment, domains, portfolio, holy symbol, favored weapon, worshippers, temples (linked locations), allied and rival faiths and a dated log. NPCs and factions have a Faith field; type `#rel` in notes to link one.
- **Key Items.** Artifacts, quest items, clues, letters and keys under Notes, with status, who has it, where it is, its quest, and powers. Type `#item` in notes to link one.
- **Merging double-ups.** If the same NPC, player, location, faction or religion ended up on two cards (a misspelling, a nickname or a name learned later), **Merge with…** joins them: choose the name to keep, and descriptions, details, logs, links, map pins and mentions all move to one card. Game notes and quests have **Join…**. Every merge can be undone straight after, and cards with very similar names show a hint.
- **Mentioned in, and renaming.** Every NPC, player, location, faction, religion and map lists the notes, quests and cards that name it, and clicking one jumps there. Rename one and every place its name was written changes too, so the links keep working.
- **Healing.** Healing potions, items and cure spells ask whether to roll for you or let you type your own dice total, and who's healed. Combat & Effects has a Potions & oils box.
- **Item cards.** The Items page has Full view (a full-width box per item with a picture you click to enlarge, upload, adjust or reset) and Compact view (one line each). Default pictures show for many items (src/item-art). A type icon sits on each item's corner, coloured by its 3.5 tier: Minor, Medium, Major or Artifact (Mundane for non-magic items), worked out from the 3.5 rules until you choose one.
- **+1 weapons and armor.** Weapons, armor and shields can be made masterwork or +1 to +5 from their card; the name, price and attack or AC follow the 3.5 rules. The Add item list offers the same choice before you add one.
- **Mundane items.** A quick list at the bottom of the Items page for everyday things (name, quantity, weight, cost), with + to add more.
- **Rearrange.** Special abilities, feats, spells, items and mundane items can be put in your own order by dragging or with ↑ ↓ arrows.
- **Pop-up descriptions** for spells, feats, items, totals and attack options, which can be turned off in Options.
- **Religion symbols.** Default holy symbol pictures (src/rel-art) appear on a religion once you add it, and a close match to a known name is offered as the spelling.
- **Item icons.** Over 50 icons chosen from each item's name (sword, axe, bow, helm, boots, potion, ring, rope…), coin icons on the Money boxes, and item-style cards in the Gear box.
- **UI scale.** Options → Customise zooms the whole app on that device, 75% to 150%.
- **Experience and items.** Add XP gained to your total (with undo). Items can be sorted by type, location, name, weight or value, with a colour for each kind of item.
- **Rules lookup.** Search the SRD rules by keyword (combat, magic, skills, equipment, conditions, environment, traps, prestige classes and more), or browse them chapter by chapter. Matching words are highlighted, and quick matches link straight to spells, feats, items and conditions. Press `/` anywhere to search.
- **Maps.** Upload world, city or dungeon maps. They're kept at up to 4096 pixels on the long side (stored as tiles), so small labels stay readable when you zoom in. Drag your locations, NPCs, factions and party members onto them, or tap one and then tap the map. Zoom with the mouse wheel (or pinch on a phone) and drag to move around the map. Hover a pin for a summary, click it for the full card, and use Move/remove to rearrange pins.
- **Custom library.** Make your own items, feats, spells, abilities and conditions. They appear in every picker beside the SRD entries.
- **Potions, oils and wands.** All 85 SRD potions and oils and 81 wands, with price and caster level. **Drink** a cure potion and it heals you, capped at your max hit points. Other potions start their spell's effect with its duration. Wands track 50 charges and also appear on the Spells tab.
- **Custom magic items.** Build weapons (from any SRD weapon, with enhancement, masterwork and special abilities like flaming or keen), armor and shields (with enhancement and abilities like shadow), and wondrous items. Give them stat bonuses, special abilities with uses per day, and spells with uses per day, charges or at will. Adding one fills in your attacks or armor automatically. Its abilities appear on the Character tab, and its spells appear on the Spells tab with a Use button and duration tracking. Any SRD item can be turned into an editable copy with **Customize**.
- **Character portraits.** Add one by choosing an image, dragging it onto the sheet or pasting it. Images are shrunk automatically and saved with the character, so exports include them.
- **Start screen.** The app opens on a title screen: **Continue** (your last character), **New Character**, **Load Character** (cards with portrait, race and class, ruleset, campaign and when you last played; search and sort; import) and **Options** (light, dark or match-your-device appearance, whether the start screen shows at launch, **back up all characters** to one file and restore it on any device, install the app, and About). Click **Character Codex** at the top of the app to come back to it.
- **New character setup.** Pick the character's ruleset once when you create it (it's then locked, so its rules always add up), plus race, class and ability score method. Only the 3.5 SRD is available so far; 3.0, Pathfinder 1st edition and 5th edition are planned. Homebrew in the Custom Library is tagged with its ruleset and only appears for characters of that ruleset.
- **Multiple characters**, plus **export and import** as JSON files.
- Light and dark themes, and layouts for desktop and mobile.

## Install it as an app (Windows, Mac, Android and more)

- **From the website:** open the Codex in Edge or Chrome (Windows) or Chrome (Android) and click **Install app** at the top, or use the browser's menu (*Install Character Codex* / *Add to Home screen*). It gets its own icon and window, works offline, and updates itself whenever a new version is uploaded.
- **Windows installer, Mac app and Android APK:** download them from this repository's **Releases** page. The Mac app works on Apple silicon and Intel Macs; the first time you open it, macOS asks you to confirm in *System Settings → Privacy & Security → Open Anyway*, because it isn't signed by a paid Apple developer account. They're built automatically by GitHub; see [native/README.md](native/README.md) for how.

## Versions and updates

**Options** shows the version you have, whether a newer one is out (or *Current*), an **Update** button and the change log. The website and installed web app check the website's `version.json` and Update reloads the new version; the Windows, Mac and Android apps check the newest GitHub Release and Update opens its download page. Copies check by themselves every few hours and show a **New** badge on Options when there's an update.

To release a new version, add an entry at the top of `src/changelog.json` (version number, date, title and what changed) and run `python tools/build.py`: the version and change log are built into the page and `version.json` is updated. Running the **Build Windows, Mac and Android apps** workflow with the version left blank makes installers with that same version number.

## Where your data is saved

Characters are saved in **your browser's local storage** on the device you use, and pictures and maps in the browser's IndexedDB storage. They aren't uploaded anywhere. To move a character to another device use **Export** and **Import**; to back up everything at once (all characters, homebrew and pictures) use **Options → Back up all characters** on the start screen, and **Restore or import** on the other device.

**Save location (share characters between computers).** In the Windows and Mac apps, and in Chrome or Edge on a computer, **Options → Save location → Choose folder** keeps your characters in a folder of your choice as well, for example a NAS, Dropbox, OneDrive or iCloud Drive folder. Everything goes in a `Character Codex` folder inside it: one `.json` file per character (the same format as Export), `homebrew.json`, and a `pictures` folder. The app reads the folder when it opens and whenever it comes back to the front, so every computer using the same folder sees the same characters; if one character is changed on two computers before they sync, the newest change is kept, and deleting a character deletes it everywhere. The app still keeps its own copy, so it works when the folder or NAS is offline. Chrome and Edge ask for permission to the folder once each visit (click **Folder: allow access** at the top). The sample character stays on each device and isn't copied to the folder.

(When the page runs inside Claude as a published artifact, it syncs characters to the user's private Claude storage instead. That code is in `src/js/store.js`. Outside Claude it falls back to local storage automatically.)

## Project layout

```
index.html            Built, self-contained app (this is what people open)
src/head.html         Page title, fonts and all CSS (design tokens at the top)
src/body.html         Static page shell: top bar, sidebar, tooltip and modal roots
src/js/app-shell.js   Install-as-app support (offline service worker, Install button) and desktop/Android differences
src/js/updates.js     Version, update checks (website version.json / GitHub Releases) and the change log
src/changelog.json    The change log; its first entry is the app's version
src/js/ui-links.js    "Mentioned in" lists and renaming names everywhere they're written
src/js/ui-itemcards.js Item type icons, rarity and item pictures
src/js/ui-merge.js    Merging double-up cards, notes and quests
src/js/ui-heal.js     Healing dialog (roll for me / I rolled) and the Potions & oils box
src/js/folder.js      Save location: keeps characters, homebrew and pictures in a folder of the player's choice and syncs it
src/js/rulesets/      One file per ruleset (rules data, calculations, sheet panels, tabs); dnd35.js is the 3.5 SRD
src/js/ui-start.js    Start screen: Continue, New, Load, Options (appearance, backups)
src/js/ui-nav.js      Sidebar menu, and the turn order shown in the round box
src/js/ui-compact.js   Compact panels and the Combat & Effects "your character" section (3.5)
src/js/ui-rest.js     Long rest (and later short rest) buttons and what each recovers
src/js/ui-panels.js   Character-sheet layout engine: panel order, width, collapse, hide (Customise sheet)
src/js/core.js        Rules data helpers, character model and derived calculations (AC, saves, skills, spells, load)
src/js/bonuses.js     Typed bonuses for items, feats, spells, conditions, races and classes, plus the stacking rules
src/js/ui-bonus.js    Stacking warnings and the bonus editor
src/js/ui-custom.js   Custom item editor, weapon/armor special abilities, item spells and abilities
src/js/ui-gear.js     Gear slots (head, neck, rings…), equipping and slot detection
src/js/ui-attacks.js  Hands and wielding rules, two-weapon fighting, ammunition
src/js/ui-world.js    Players, NPCs, Locations, Factions, Religions and Key Items (under Notes); name links in notes
src/js/ui-mention.js  # name picker in notes
src/js/ui-map.js      Maps tab: map pictures, pins, drag-and-drop, zoom
src/js/ui-companion.js Companions: animal companions, familiars, paladin mounts, custom
src/js/ui-prestige.js Prestige classes: requirement checks, spellcasting advancement, rules overview
src/js/images.js      Picture store (portraits, NPC/location pictures, maps) kept separate from characters
src/js/ref.js         Hover tooltips, detail popups and the searchable picker
src/js/store.js       Saving and loading (local storage, optional Claude sync)
src/js/ui-sheet.js    Character, Skills & Feats tabs
src/js/ui-other.js    Spells, Combat & Effects, Items, Notes, Quests and Library tabs
src/js/ui-rules.js    Rules Lookup tab: search, chapter contents and reader
src/js/events.js      Input binding, button actions and start-up
data/srd.json         SRD content extracted for the app
tools/build.py        Bundles src/ and data/ into index.html (and writes sw.js)
tools/make_icons.py   Draws the app icons
manifest.webmanifest  Web app name, colours and icons
icons/                App icons
native/               Windows and Mac (Tauri) and Android (Capacitor) apps, and the GitHub workflow that builds them
tools/parse_srd.py    Regenerates data/srd.json (entries and rules chapters) from the Markdown SRD
```

There is no framework and no npm build: it's plain HTML, CSS and JavaScript.

## Developing

1. Edit files in `src/`.
2. Rebuild: `python tools/build.py`
3. Open `index.html` in a browser.

Commit both your `src/` changes and the rebuilt `index.html`.

To regenerate the rules data, for example after fixing a parsing issue:

```bash
git clone --depth 1 https://github.com/olimot/srd-v3.5-md
pip install markdown beautifulsoup4 lxml
python tools/parse_srd.py srd-v3.5-md
python tools/build.py
```

## Hosting it

To host it on GitHub Pages:

1. In your repository on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)`, then click **Save**.

After a minute the app is live at `https://<your-username>.github.io/<repository-name>/`.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for ideas and guidelines.

## Licenses

- **Code** (everything in `src/` and `tools/`) is released under the [MIT License](LICENSE).
- **Rules text** in `data/srd.json` (and embedded in `index.html`) is Open Game Content from the System Reference Document v3.5, used under the [Open Game License v1.0a](OGL.md). The SRD content was taken from [olimot/srd-v3.5-md](https://github.com/olimot/srd-v3.5-md).

This project is not affiliated with, endorsed by or sponsored by Wizards of the Coast. It includes only Open Game Content from the SRD and no Product Identity.
