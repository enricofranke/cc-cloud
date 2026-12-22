# Changelog

All notable changes to CC: Cloud. Versions before 0.9.0 were development milestones and were not published.

## Unreleased

## 1.0.0-beta.2 – 2026-12-22

### Getting started
- For Minecraft 26.1.2, NeoForge 26.1.2.109+ and Java 25. Install the same build on the server and all clients.
- Back up your world before upgrading. Keep CC: Tweaked installed if your world uses its blocks or programs.
- Try the new Cloud Computer with `help` and `edit startup.lua`. Connect it to a mainframe with an uplink to
  open the terminal in a browser. The advanced model adds colour and mouse input.

### Cloud Scripts in WebAssembly
- **Write scripts in AssemblyScript** (TypeScript syntax) and upload the compiled `.wasm` in the dashboard: "New script" →
  "WebAssembly (.wasm)". They use the same `cloud` API as Lua scripts, with the same rights, actions, events, timers and
  storage, and run inside the mainframe like them. The SDK and a build guide are in `wasm/assemblyscript`.
- The source you upload with the module is shown in the editor (read-only), so everyone with access sees what runs.
- **WebAssembly programs on Cloud Computers:** upload a `.wasm` in the computer's editor (“+ .wasm”) and run it from the
  shell by its name, with arguments. It gets the keyboard while it runs; Ctrl+T ends it.
- **Safe on public servers:** each script gets a hard memory cap, the same CPU share as Lua scripts, a limit on host
  calls, and only CC: Cloud's own host functions (no WASI, no file or network access). Modules are checked when they are
  saved and again before every start. New config: `cloudScriptWasmMaxBytes`, `cloudScriptWasmSourceBytes`.

### Cloud Computers
- **Computers of our own.** Programs run on the mod's own Lua runtime, no CC: Tweaked needed: a shell with `ls`, `cd`,
  `cat`, `cp`, `mv`, `rm`, `mkdir`, `label`, `id`, `help`, an interactive `lua` prompt and the `edit` editor. A
  `startup.lua` runs when the computer boots.
- **Familiar APIs:** `term` (colours, cursor, scroll, blit), `os` (events, timers, sleep, time, label), `fs` (files and
  folders on the computer's own drive), `redstone`, `textutils`, `colors`, `keys`, and `peripheral` for the machines next
  to the computer, read through the same cards the dashboard shows.
- **Safe on public servers:** every computer has a CPU and memory budget, a 1 MB drive it cannot leave, limits for
  events, timers, open files, redstone changes and input, and runs off the server thread.
- `load` compiles at most 256 KB of code, also from a reader function, in Cloud Scripts and on computers.

### Cloud Computers: the block
- **Cloud Computer and Advanced Cloud Computer**: a computer you place in the world, without any other mod. Right-click
  opens its screen with CC: Cloud's own pixel font: type, paste a line with Ctrl+V and, on the advanced one, click, drag
  and scroll in 16 colours. Hold Ctrl+T to stop a program, Ctrl+R to restart, Ctrl+S to shut down.
- **Redstone on every side**, named as the computer sees them (front is the screen).
- **Breaking it keeps it:** the item remembers number and label and brings the files back – for its owner only.
- **On the dashboard like any computer:** put an uplink on it for the Computer card, the browser terminal and the editor.
- **Safe on servers:** only the owner, their team and admins may use it; another team's claim shuts it down.
- **Off means off:** a computer that is off emits no redstone, and the Computer card says so instead of setting an output.
- **Windows-safe file names:** `con`, `nul`, `com1` and the other Windows device names are refused on a computer's drive.

### CC: Tweaked is optional
- **CC: Cloud runs on its own.** Mainframes, uplinks on machines, probes, relays, Fiber Cable, upgrades, every machine,
  storage and redstone card, the bridges, sensors, tablet, display, rules, scenes, presets, reports and the API work
  without CC: Tweaked.
- **CC: Tweaked 1.120.0+** adds ComputerCraft computers, the `cloud_uplink` peripheral for custom widgets,
  Script Store installs, the Peripheral card and CC cables. Cloud Computers and Cloud Scripts work on their own.
- **Recipes without CC: Tweaked** use vanilla items in place of the CC parts (Crafter, Chiseled Bookshelf, Observer,
  Tinted Glass, Compass, Clock, End Crystal). With CC: Tweaked the recipes stay as they were. The docs show both, each
  marked; the handbook and JEI show the one the server loaded.
- **Quests:** without CC: Tweaked the quest book gets only the CC: Cloud chapter; the CC: Tweaked chapter follows on the
  first start with CC: Tweaked.
- The dashboard knows whether the server has CC: Tweaked and explains what needs it (Script Store, setup guide).

### Crash reports, usage stats and feedback
- **Help improve CC: Cloud, if you want to.** A server owner can agree to send crash reports of the mod and anonymous usage
  stats, each on its own. Off by default: without a yes nothing is sent, nothing is read and no connection is opened. The
  question comes once, in the dashboard and on the mainframe screen, with an equal Yes and No, and a No stays a No.
- **See exactly what goes out.** "Show exactly what would be sent" and `/cccloud reports show` show the real payloads.
- **Take it back any time** with `/cccloud reports off` or in the dashboard's settings. It works at once.
- **Send feedback** from the dashboard's settings or with `/cccloud feedback <text>`. You see the exact message and confirm
  each one. Technical info stays out unless you tick the box.
- **No personal data.** No names, UUIDs, addresses, worlds, files, coordinates, chat, Lua code, items or tokens, and no
  install id. Every field is listed in `docs/PRIVACY.md`. Reports are deleted after 90 days.
### Dashboard presets
- **A dashboard never starts empty:** a mainframe nobody has arranged offers the official preset that fits its devices
  best, one click away. Dismissing it is remembered per mainframe in that browser.
- **Eight official presets** in the mod, in English and German: base overview, power grid, ME/RS command centre, reactor
  control, farm and production, doors and redstone, alerts and status, and a phone quick panel.
- **Presets tab in the layout editor:** shows how each preset suits this base, with a live preview. It only asks which
  device goes where when several fit. A preset always lands on a new page, never over yours, and Undo takes it back.
- **Share codes:** turn a page into a `ccp1.` code and paste it into any dashboard, offline. The code holds layout only,
  has a checksum, and pasted codes are marked as unsigned community content.
- **Community presets:** the signed store now lists presets too. The server loads and verifies them, the dashboard needs
  the right to edit the layout. A store preset's short code is its id, and the website has a gallery with copyable codes.
- **Safe by design:** no Lua and nothing that runs. Controls keep their action, name, confirmation and PIN, restricted
  sections stay restricted, and a preset never installs a script.

### Share links
- **Views travel with their card.** A shared page now shows widgets built in the editor and by presets, instead of an
  empty card. Restricted sections stay out, and "hide exact numbers" also holds for a view.

### Lua: more than drag and drop
- **Canvas widget:** a program draws its own card with lines, shapes, text, gradients, icons, item icons and bitmaps.
  The dashboard scales it and follows the light or dark theme. Clicks and drags come back as events, with the same
  rights, PIN and confirm as a button. Share links show it without input.
- **Cards from Lua:** `cloud.group` and every widget take a place on the 12-column grid. Groups also take a colour, an
  icon and an order. The layout editor still has the last word.
- **Read other cards:** `getCards()` and `getCard(id)` on the mainframe peripheral read what a viewer sees, never
  restricted cards.
- **New programs:** `cloud-mimic`, `cloud-map`, `cloud-snake` and `cloud-overview`, also in the script import's examples.

### In-game screens
- **Easier to read:** button and tab text is crisp on the light buttons, grey text is brighter, and a caption is only cut
  when it really does not fit next to its value.

### Mainframes
- **Rename a mainframe** in its screen or in the dashboard's settings, with the "Edit the layout" permission. Up to 32
  characters; empty goes back to the default name. The dashboard, tablets, displays, the network map and the mainframe
  list follow right away, the audit log records it, and the name survives breaking and restoring the mainframe.

### Cloud Tablet
- **The Alerts tab shows what happened.** The server keeps the latest 50 alerts of each mainframe, so opening the tablet
  shows them, with their card and age. Before, the tab only showed alerts that fired while you were looking at it. A
  dashboard that reconnects gets the same history. Restricted cards' alerts and player names stay filtered as on the web.
- **Alert pop-ups:** with an Advanced Cloud Tablet in your inventory or Curios slot, your mainframe's alerts appear as a
  toast, also with the tablet closed. At most 3 at once, then one every 4 seconds; a switch in the Alerts tab turns them off.
- **Buttons with a confirmation work.** The hint after the first click pushed the whole list down, so the second click
  landed on the button above: Reboot, Shut down, scenes and "All on" with a confirmation seemed dead or pressed the wrong
  button. Now the button stays where it is and says "Click again to confirm".
- **Messages stay visible when you scrolled down:** errors like "Read-only" and the PIN prompt were at the top of the list,
  out of sight. Errors float over the list now, the PIN prompt scrolls into view with the cursor in it and Enter sends it.
- The Computer card's Turn on, Reboot and Shut down are greyed out when they make no sense, as on the dashboard.

### Fixes
- **"Ask before switching" now also asks on dashboard toggles.** It only worked for buttons, a toggle switched at once.
- **Cloud Scripts are no longer stopped by server lag.** Their CPU limits count the CPU time a script really used, not
  the time that passed: on a lagging server or during a garbage collection pause even a tiny script could end with
  "ran for more than … ms without pausing".

### Layout editor
- **Programs started while the editor is open show up in it.** Before, their new cards and widgets only appeared after
  leaving the editor, and saving kept the old view of the card.
### Cloud Displays
- **New screen on the dashboard** (settings, Cloud Displays): every display of the mainframe with position, size, status
  and a preview. Pick what it shows, switch in-world clicks, unlink, without walking there. Needs "Edit the layout".
- **Custom cards and whole pages on a display**, not only one original card.
- **Restricted cards on a display, if you want them:** a per-display choice with a clear warning, only for players who
  may see those cards. It ends as soon as the player who made it loses that right. Works in the display's screen too.
- **A display says "Mainframe offline"** when the mainframe is off, without power or disabled.
### Crafting
- **Stuck crafts:** a craft with no progress for `craftStuckSeconds` (default 60) shows a red **Stuck** badge with the reason, alerts once and can start a rule ("a craft gets stuck"). **Retry** cancels it and asks for the same craft again (dashboard crafts only).
- **Not enough items never blocks an order.** The craft dialog lists what is missing with have / need, and says how many are possible right now, with a one-click **Craft 37** next to **Order anyway**. An order waits as "Waiting for items", starts by itself once the items are there, survives a restart and can be cancelled. Lua and rules get the same.
- The error code `missing_resources` is now `not_enough_items`, in job rows too. Auto-stock keeps failing and pausing as before.

### Factory Manager
- **Program view:** the button on a Factory Manager card shows the program with all errors and warnings, for sessions that may see coordinates.
- **Edit and import:** with the new permission `device.program` (admin and owner), edit or paste SFML or load a .sfml, .sfm or .txt file. It compiles first, shows old and new line counts and the changes, keeps a broken program out unless you confirm, needs the PIN if the mainframe has one, and Undo restores the old one once. Written to the audit log.
### More tech and logistics mods
- **Integrated Tunnels:** an uplink on a logic cable shows the whole network: items, item types, fluids, interfaces and
  an item search. Integrated Terminals show the same network, so they need no card of their own.
- **Integrated Crafting:** an uplink on the cable with a Crafting Interface lists the network's crafting jobs and what each
  waits for, with a Cancel all button.
- **Classic Pipes:** an uplink on a networked pipe shows the logistics network: items with a search, craftable types, requests
  under way and what stocking pipes are short of.
- **Pipez:** a pipe's sides, targets, upgrade, filters and rate. With an upgrade that has a redstone mode the dashboard can
  switch the pipe, "Always off" is its off switch. An uplink only holds on a configured pipe.
- **BBL Strainers:** what the Strainer is doing, progress, input, mesh, fluid and output.
- **Trash Cans:** what a can takes, its last deleted stacks and a switch between allow and deny list.
- **Stepcrafter:** the Step Crafting Monitor as a card, with its tasks and Cancel all.
- **Refined Types:** the Network Energizer's energy reserve, with a warning before the network runs out.
- **Enderthing:** Ender Key Chests as searchable storage cards. Private chests stay private.
- Checked and left out, with the reasons in the compatibility list: Cable Tiers and Extra Disks (the RS Cloud Bridge covers
  them), Laser Bridges, Universal Grid and the mods that only add items.
### Magic, progress and world mods
- **Neo Vitae:** Ara Vitae (blood, tier, progress), Master Ritual Stone and Hellfire Forge cards, and an Anima card with your EV (only for those allowed to see positions). New server setting `animaCard`.
- **Thaumaturge:** Essentia, Aura Node, Runic Matrix and Crucible cards, with a warning when an infusion turns unstable.
- **Applied Thaumaturge:** Arcane Assembler card and an ME Essentia card with the essentia stored in the ME network.
- **Silent Gear:** one Machine card for the alloy makers, Metal Press, Material Grader and Salvager, plus a Starlight Charger card.
- **Apothic Enchanting:** Library card with the stored enchantments, their levels and points.
- **Ice and Fire:** Dragon Forge card with state, progress, inputs and output.
- **FTB Ranks:** a Ranks card with power and online counts (only for those allowed to see positions). New server setting `ranksCard`.
- **Sophisticated Backpacks:** placed backpacks are Storage cards with search.

### In-game help
- **Hold G on any CC: Cloud item** in a tooltip, like in AE2: the handbook opens on the page for that item.

### Dashboard: resizing
- **Widgets stop at their minimum height.** The size badge turns red and the widget bounces, the same as for width.
  Widgets below their content height no longer stretch the ones beside them; saved layouts are lifted on load.
- **Watchlist, jobs and sensor log scroll inside their box** instead of growing the row.

### Dashboard: build it yourself
- **A pencil on every card** opens that card for editing right where it is: its settings float next to it and the other
  cards step back. The settings have sizes S to XL, width and height, page, and a list of the card's widgets.
- **The toolbox** floats above the grid. Cards: an empty card, ready-made cards built from what your base really
  publishes (Overview, Energy, Trends, Status lights, Controls, Storage) and the cards of other pages. Widgets: every
  widget type. Hidden: what you hid. Drag anything onto the grid or click it; drag a card or widget onto the toolbox to
  hide it, Undo is in the message.
- **New widgets without Lua:** drag a type onto a card or free space and pick its data. The picker lists everything in
  your base that fits, with live values. A switch, a button or a slider controls the same machine as the original.

### Storage
- **Items, Craft, Fluids and CPUs are buttons on the card**, there is no extra Browse step.
- One crafting request can now ask for up to 100,000 items (`maxCraftAmount`, was 4,096). An existing server keeps its
  config value.

### Devices stay paired
- **Sneak + right-click on a mainframe with a Link Card no longer removes every paired device.** It happened without a
  question, in the same move that picks a machine for a probe. Removing devices now only works in the Devices tab of
  the mainframe screen or by command. The click stores the mainframe on the card, like without sneaking.

### Analyzer across dimensions
- **An ender link to another dimension is visible:** a purple beam at the relay, and nearby the HUD names the dimension
  and the signal. It was not drawn at all.
- **The route of a device stays in your dimension.** It drew lines to the coordinates of relays in another dimension.
- **With no node of yours around, the HUD says which dimension your network is in** instead of showing nothing.

### In-game overlay
- **The overlay no longer shows what is inside another team's claim.** Holding a relay, uplink, Link Card or analyzer drew
  devices, lines and rings through walls, which worked as an X-ray of that base. Unclaimed land stays visible.
- **A mainframe's range ring is yellow**, so it stands apart from the relays' rings.

### Dashboard: more room on big screens
- **The dashboard grows to 2400 px** (it stopped at 1280 px, half of a 2560 px monitor stayed empty).
- **The layout editor's settings float above the grid** in their own window instead of taking a column, so opening them
  no longer squeezes the cards and they don't read as one more card. Drag the window by its header; during a drag it
  turns see-through and lets the drop through. The accent colours show in colour again and the panel no longer scrolls
  sideways or jumps when you click an icon.
- **Every window behaves the same:** X, Esc and a click outside leave the whole flow, the new ← goes one step back, and a
  finished action (crafting started, stock rule saved) closes everything and confirms with a short message.
- **Remove** in the stock rule window takes an item off the watchlist. "Turn off" left a "Min 0 · up to 0" row behind
  that could not be removed.
- A storage network that is not connected no longer says "The mainframe is offline": it names the storage network, the
  bridge and the controller.

### Upgrades by right-click
- **Right-click a mainframe with an upgrade in your hand and it goes in.** The Quantum Core goes to its own slot, cards
  and the Chunk Anchor to the first free one. A higher tier replaces a card of the same type and the old card comes back
  to you; the same or a lower tier is refused, and so is a full mainframe. The action bar says what happened. The right
  is the same as for the Upgrades tab: players without "Manage devices" change nothing, and a claim mod that refuses the
  click still wins.

### Multiplayer: relays belong to your team
- **A relay now carries only its team's networks.** Before, any network in range used any relay: another team ran over
  your relay (your relay paid the FE), saw it on their topology, map and 3D view and reached into your base with it.
  Now a Cloud Relay, Advanced Cloud Relay or Ender Relay belongs to the player who placed it and carries the networks
  of its owner, the owner's team and that team's allies (FTB Teams; scoreboard teams; without a team mod only your
  own). Another team's relay never shows up on your topology, map, 3D view, mainframe screen or analyzer.
- **Share with: Team / Everyone** in the relay's screen: its owner (or a server admin) can share a relay with every
  network, e.g. a public relay at spawn. Server default: `relayShareDefault = "team"` in `[network]` (`"everyone"`
  restores the old behaviour; applies at once).
- **Old relays keep working:** relays placed with 1.0.0-beta.1 or older have no owner and still carry every network
  (logged once). Break one and place it again to make it your team's.
- An Ender Relay only joins the group of a mainframe it carries, so another team can't pull your Ender Relay into
  theirs. Team changes apply at once with FTB Teams (within 10 seconds for scoreboard teams); the team check is cached
  and never runs per tick.

### Same jar on client and server: the join check
- **You are told when your CC: Cloud jar is not the server's.** Minecraft never downloads mods and every test build has
  the same version number, so a player with an older jar joined without anyone noticing. Now the chat says so right after
  joining, with both versions, and the server log names the player. Nobody is refused: clients from before this check
  still join, and they get the message too.
- **The right jar is one click away:** the message links to the server's own jar (`/api/download/cccloud.jar` on the
  dashboard address: LAN, your internet address or CC: Cloud Connect). Without a dashboard you can reach, the message
  comes without a link. `webJarDownload = false` switches the download off; 6 downloads per hour per address.
- **Every jar knows its build:** version, git commit and a `-dirty` mark for uncommitted changes. `/cccloud version` shows
  it, and the server log names it at start. `./gradlew build -PdevBuild=5` makes a test build `1.0.0-beta.2+dev5`, so the
  mod list and the file name show it too.
### 3D view: the terrain stays when chunks are not loaded
- **Network → 3D with the mainframe's chunk unloaded showed the device models on an empty background.** The server has no
  view of a network that is not loaded, so it answered "out of range" for everything and the browser even dropped what it
  had. Now the terrain is saved: whenever a chunk near a network unloads, and whenever the view builds a section, it goes
  to `<world>/cccloud/voxels/<mainframe>/`, and unloaded areas show their last known state, also after a server restart
  (the network map survives the restart too). Loaded chunks stay exact and live.
- The view says **Terrain from the last visit** while part of it is not live, and updates by itself when the mainframe
  comes back.
- **Safe by design:** the saved terrain never contains ores (they show as stone: what may show near your nodes depends on
  those nodes, which can change), each mainframe has its own folder, and claims, roles and the range are checked on every
  request. Purging a mainframe deletes its folder. docs/SECURITY.md has the details.
- **Cheap for the server:** an unloading chunk outside every network costs one map lookup; one in a view area costs
  microseconds on the server thread, everything else runs in the background with bounded queues, and nothing is ever
  loaded or generated for this.
- New config, live with `/cccloud config reload`: `voxelCacheMaxAgeDays` (30), `voxelCacheMainframeMB` (32),
  `voxelCacheTotalMB` (512, 0 = nothing on disk). `/cccloud map stats` has a line for it.

### CC: Cloud Connect – an HTTPS address with one command
- **`/cccloud internet connect mybase`** gives your dashboard the address **https://mybase.cccloud.dev**: HTTPS, from
  anywhere, with no port forwarding, no domain and no proxy (server owner, op level 4). The server keeps one outbound
  connection to the CC: Cloud relay; `/cccloud internet connect` suggests a free name, `/cccloud internet connect release`
  gives it back. Or set `internetAccess = "connect"` and `[connect] connectName`. Applies at once.
- **Just works, safe by design:** new browsers still need [Allow] in game, PIN-protected controls keep their PIN (all
  control from the internet only with the PIN: `internetRequirePin = true`), the dashboard port stays LAN only. The relay serves the official dashboard of your mod version itself and passes
  only data through the tunnel, so nobody can put a fake page on a cccloud.dev address. The name belongs to a key the
  mod keeps next to the server (`cccloud/connect/`); unused names are freed after 90 days.
- The mainframe screen shows the Connect address first and whether it is online; pairing links in chat use it.
- The relay could technically read dashboard traffic (HTTPS ends at Cloudflare); it is run by the mod author, stores
  nothing and keeps no request logs. Prefer your own HTTPS? Keep `off` and use a reverse proxy or tunnel.

### Internet access in one setting
- **`/cccloud internet http`** opens the dashboard to the internet with one command (server owner, op level 4): the chat
  shows the link to open, the port to forward in the router and how to test it from a phone on mobile data. Or set
  `internetAccess = "http"` (optionally `internetDomain`) in the server config. `/cccloud internet` shows the state,
  `/cccloud internet off` closes it again. It applies at once (live config). The old `[web]` keys keep working as
  advanced settings.
- **Plain HTTP just works** (easy mode): no PIN needed; PIN-protected controls keep their PIN. It can be read on the
  network path, so: new browsers still need [Allow] in game (requests from the internet are marked), browsers unused
  for 24 hours are logged out when they come from the internet (`publicTokenIdleHours`), stricter limits and a lockout
  after wrong codes for internet addresses, share links stay read-only, and API keys can't control anything over plain
  HTTP from the internet.
- **Stricter, optional:** `internetRequirePin = true` – every control action from the internet asks for the mainframe
  PIN (once, then 10 minutes per browser); mainframes without a PIN are view-only from outside, and their owners are
  told when they join.
- A warning line in the server log, a short line for ops when they join and a small dashboard banner (dismissible per
  browser session).

### Every CC peripheral shows up: the Peripheral card
- A block without a card of its own still gets one if CC: Tweaked can talk to it: put an uplink or a Cloud Probe on it
  and the **Peripheral card** appears. In the layout editor, click the card and pick up to 6 of its values (methods that
  take no arguments, like `getEnergy`, `isRunning` or a storage's `size`), up to 2 of them also as a chart, and – if the
  block has one – a `set…(true/false)` method as an on/off switch.
- Safe by design: only the methods you picked are ever called, every 2 seconds and less often if they are slow; methods
  that need arguments are never offered; texts are cut to 64 characters; the switch needs the "Use controls" right, a
  confirm step and, unless you turn it off, the PIN. Choosing values needs the right to edit the layout.
- New server settings `peripheralCard` (on) and `peripheralPollSeconds` (2).

### More mods from All the Mods 11
- **Just Dire Things:** generators (output, energy, burn or fuel tank), every machine with a redstone mode (breakers,
  placers, clickers, droppers, swappers, fluid machines, item collector, experience holder, paradox machine, energy
  transmitter) and sensors. Generators and machines can switch their redstone mode from the dashboard.
- **Productive Trees:** Sawmill, Pollen Sifter and Stripper (progress, input, output, by-products, axe).
- **Ranged Pumps:** what the pump is doing, its tank, energy and how far it has scanned.
- **Charging Gadgets:** the Charging Station's energy, fuel and the item it charges, with that item's charge.
- **wd's Selling Bin:** what is waiting to be sold and what it is worth, the bin's credit, auto-sell on/off and a
  "Sell now" button.
- **Cooking for Blockheads:** fridges, cabinets and counters as searchable storage cards, the oven (what is cooking, fuel,
  output) and the toaster with its switch.
- **Farming for Blockheads:** the Shipping Bin (next shipment, goods, emeralds paid out).
- **Training Dummy:** a DPS meter – the dummies near your mainframe with damage per second, last hit, streak total, who
  hit them and a DPS chart.
- **FTB Essentials:** a Warps card with the server's warps, their dimension and coordinates (read-only; homes stay
  private). New server setting `warpsCard`.
- Checked and left out, with the reasons in the compatibility list: Mystical Agradditions (no machines), Item Collectors
  (nothing to count, no switch), the Elevator mod (no cabin to call – it would mean teleporting players from the
  dashboard), Refined Flow Analytics (no public API yet), AE2 Network Analyser, LaserIO, More Red, Iron Jetpacks and
  Mining Gadgets; Power Armor's machines use the Energy card.

### Network map: modded dimensions
- The dimension tabs show the real names and an icon for the Aether, the Undergarden, All the Modium's Mining Dimension,
  The Other and The Beyond, Stellaris' Moon and Earth Orbit, Witchery's dream worlds and more; unknown dimensions get a
  name and an icon from their id. The tabs scroll on phones.
- The Y sliders of the 2D slice and the 3D cut cover each dimension's own height (the Aether starts at −32, The Beyond
  at −128).
- Dimensions with a roof – the Nether, the Undergarden – open the 2D map on a slice at your network's height instead of
  showing the bedrock roof.
### New: Advanced Cloud Sensor
A room nobody should enter? Place an **Advanced Cloud Sensor** – you get a push notification as soon as someone comes
in, and who it was: a player's name or the kind of mob.
- Watches a zone in front of it or around it (3×3×3 by default, up to 9×5×9; new configs `advancedSensorMaxZoneX/Y/Z`),
  outlined in the world while you hold the sensor or a Link Card or have its screen open. The zone must lie in your own
  claim or unclaimed land (FTB Chunks; not in spawn protection).
- Reports players (by name), hostile and passive mobs (with their type, e.g. "Zombie", "Villager"), items and other
  things that move – filtered by: everyone / players / mobs / hostile mobs, "ignore me and my team" (on by default), an
  allow and a deny list of player names. Spectators and vanished players are never reported.
- Its own dashboard card: who is inside, the last 20 events with relative time, today's count, arm/disarm and the
  filters; an "occupied" light on its group's Redstone card. Powers redstone like a lever while something matching is
  inside – also disarmed and without a mainframe.
- Alerts to the dashboard and to push targets (Discord, ntfy, webhook) without spam: the first at once, then one summary
  per cooldown ("3 Zombies entered Reactor room"), and a cooldown per entity (new configs `advancedSensorAlertCooldown`,
  `advancedSensorEntityCooldown`).
- Rules: new trigger "an Advanced Sensor detects …" (anyone, a player – optionally by name –, a mob, hostile, passive, an
  item, something else); `{who}` in an alert text names who it was ("{who} betritt den Reaktorraum").
- Privacy: only operators and up (`view.positions`) see player names; viewers, share links, Cloud Displays and API keys
  without that right see "a player". `advancedSensorPlayerNames = false` turns names off for the whole server.
- Recipe: Cloud Sensor, two observers, an eye of ender, a Cloud Core and AllTheModium ingots (without AllTheModium: gold
  and diamonds). Counts 0.5 devices (`advancedSensorCapacityWeight`) and costs 4 FE/t while armed
  (`mainframePerAdvancedSensorFE`). In JEI, Jade, the handbook and the docs (EN/DE).
### Settings without a restart
- Every setting of `cccloud-server.toml` and `cccloud-integrations-server.toml` now applies while the server runs: save
  the file, or run `/cccloud config reload`, which re-reads both files and lists what changed, what was applied live and
  what would need a restart (nothing does today). `/cccloud config show [key]` shows the values with their defaults;
  secrets such as the TLS key path are only shown as "set". Both need `cccloud.command.reload` (op level 4, console).
- The last comment line of every setting in the file says `(applies live)` or `(restart required)`; the file starts with
  a short note on live reload. NeoForge rewrites existing files once to the new comments (it keeps a backup).
- `[web]` changes restart only the dashboard's web server: a new port or address is opened before the old one closes; a
  port in use or unreadable TLS files keep the old server running with all its old settings (log and command say why,
  the next reload retries). Open dashboards reconnect by themselves. `/cccloud config reload` also loads renewed TLS
  certificates at the same paths and starts a dashboard that could not start before.
- Switching `webAllowInternet` on behaves exactly like a start with it (same log lines and warnings); switching it off
  disconnects every browser at once.
- Values that were only read at start now follow the file: API rate limits of keys and IPs already in use (a lowered
  limit holds at once, nothing is refilled), the API and event-stream switches (open streams end at once), the upgrade
  base limits (`baseDevices`, `baseBrowsers`, `baseRules`, `baseHistoryHours`), Cloud Switch changes per second,
  `mainframeMaxInputFE` and the relays' input rate, `trackedItemsPerStorage`, `mapTileMaxAgeDays` (sweeps at once), and
  the `[cards]` switches of the integrations (cards are detected again, so `mffsRequirePin` reaches shown cards).
- Open dashboards update their menus when a feature switch changes (API, push, rules, scenes, terminal, voxels,
  production statistics, Script Store).
- Fixes found on the way: after a `scriptStoreKey` change the store index verified with the old key was still trusted
  for up to 5 minutes; push retries used the allow-list of the first attempt; cave slices (`mapSlices = auto`) now count
  the dashboard as internet-facing while the running server allows the internet, even if a reload could not apply yet.
- **FTB Quests: the quests come with the mod.** A beta tester added CC: Cloud to his server and saw no quests: the
  chapters were separate files to install by hand. Now every release has two jars and a quest zip:
  - `cccloud-<version>.jar` – **playing on your own server or in singleplayer?** Take this one. With FTB Quests it adds
    the two chapters (CC: Tweaked, 24 quests; CC: Cloud, 39 quests; English and German) to the quest book on the first
    start, before FTB Quests reads it: backup first, never replaces other chapters or texts, ATM11's Tech group or a new
    "CC: Cloud" group, nothing at all if one of its ids is already taken, and its CC: Tweaked chapter only when the pack
    has none. Only once (`config/cccloud/quests-installed.json`): a chapter you delete stays deleted, and newer versions
    only update chapters and texts nobody changed. One log line says what happened; `installQuests = false` in
    `cccloud-server.toml` turns it off. Players get the quests from the server, as with any FTB Quests book.
  - `cccloud-<version>-modpack.jar` – **making a modpack?** The same mod (same id and version), but it never touches the
    quest book (`installQuests` is off and the quest files are not inside). Ship the chapters from
    `cccloud-quests-atm11-<version>.zip` (chapter and lang files, `install.sh`, `README.txt` EN/DE) in your quest book.
  - The release notes start with "Which download?". README, Getting started (new "Install" section with "Quests"),
    Troubleshooting and the in-game handbook (EN/DE) explain it, with a note for pack makers.
- The CC: Tweaked chapter writes its turtle-upgrade components as FTB Quests writes them back, so an FTB Quests re-save
  no longer counts as a change.

### Fix: layout editor side panel
- The accent colours of cards and widgets all showed grey and did not wrap (a scene-editor style leaked into the
  editor), and the icon grid was wider than a narrow side panel – the panel scrolled sideways and jumped when an icon
  near the edge was clicked.

### Fix: the pairing request showed up twice in chat
- Reading the code on the mainframe screen and closing it to click [Allow] sent the request (and the internet
  warning) into chat a second time. Closing the screen now only sends it to players who have not had it in chat yet.

### Fix: item icons were rendered again after every server start
- On big packs only about 4,000 icons per player and hour were kept: the upload limit dropped everything over it
  silently, while the mainframe screen counted those icons as done – after a restart they were missing and rendered
  again ("Item icons: 9.472 / 36.754" climbing on a hosted server). The limit now fits one full render of the pack per
  player and hour, players at the limit get no further batches, and nothing over it is lost (it waits in the queue).
  The same fix for block textures of the 3D view.
- The icon store is written to disk within about a second of every upload (a small journal file, renamed into place),
  not only every minute and at a clean stop, so a hosting panel that kills the server loses at most the last second.
  Only items whose mod version really changed are rendered again.

### Item icons right after server start
- A dedicated server now draws the simple item icons itself at start, so the dashboard has icons before anyone joins:
  flat items (ingots, tools, most modded items, tinted like in the inventory) and plain cube blocks (stone, ores, logs,
  machines with a cube model) from the textures in the mod jars, on one low-priority background thread. In All the Mods
  11 that is about 27,000 of 38,500 items. Chests, slabs, stairs, 3D models and other shapes still come from the first
  player with CC: Cloud, whose game renders every icon in the background as before and replaces the server's (which are
  marked `source: "server"` in the icon manifest; client renders are never replaced by server renders). New config
  `renderIconsOnServer` (default true). Singleplayer and LAN are unchanged: the host's game renders everything.
- Vanilla items on a dedicated server: new opt-in config `downloadVanillaAssets` (default false) downloads the official
  Minecraft client jar of exactly the server's version from Mojang once (HTTPS to Mojang's hosts only, SHA-1 checked,
  cached in `<server>/cccloud/cache`) and reads only its item textures and models locally; nothing from it is passed on.
  Turning it on means agreeing to Mojang's terms. `vanillaAssetsJar` (a client jar you own) keeps working instead.
  Without either, the server logs one hint at start and vanilla items wait for the first player.
- `/cccloud icons status` shows icons by source (game clients / server / missing), the server renderer's progress and
  where vanilla textures come from; `rebuild` also redraws the server's icons.
- The `[icons]` settings apply while the server runs like all others: after a change the server opens the vanilla
  textures again and draws the icons that are still missing.
- The texture fallback found mod assets only for namespaces with an English language file; it now indexes every mod
  jar's `assets/` folder.

### Security
- Machines in another team's claim stop working on the dashboard. Before, an uplink, Cloud Bridge, Cloud Redstone
  device or wired machine card placed in unclaimed land kept reading and controlling its machine after another team
  claimed the chunk (only the Cloud Probe checked again). Now every device is checked when it is linked or loaded, at
  once when FTB Chunks reports a claim or unclaim or FTB Teams a change of teams or allies, before every action, and in
  a light background pass. A blocked card says "Blocked – this machine is in <team>'s claim" (the team's name only for
  players allowed to see positions; in English and German), reads nothing and refuses every control with
  `claim_blocked` – also from rules, scenes and the API. The Cloud Tablet and Cloud Displays show it too. An Advanced
  Cloud Sensor in another team's claim stops watching; its zone check uses the same claim rules. It works again by
  itself when the claim is removed or the teams become allies. Members and allies of the claiming team count as the same team; operators get no exception. Only FTB
  Chunks claims are checked; other claim mods are not integrated yet.

## 1.0.0-beta.1 – 2026-10-30

The first public beta. CC: Cloud needs **CC: Tweaked 1.120.0+** next to it (Minecraft 26.1.2, NeoForge 26.1.2.109+,
Java 25) – for 26.1.2 it is on [Modrinth](https://modrinth.com/mod/cc-tweaked) only. Drop both jars into `mods/` on the
client and the server, place a Cloud Mainframe and follow the pairing code
– or read [Getting started](https://cccloud.dev/en/docs/start/). Found a bug? Report it in the
[Discord](https://discord.gg/4fnQcvbzg6) #help forum or as an [issue](https://github.com/enricofranke/cc-cloud/issues/new/choose).

### Fixes and follow-ups
- Cloud Redstone devices placed by `/setblock`, a structure or a schematic paste with their link in the block data now
  show on the dashboard at once; before, they only appeared after their first state change.
- Cloud Probes are their own kind of device on the network map: own icon and label, and a thin purple line to the
  machine they read on the 2D map, in the 3D view (with a frame on the machine) and on the mini map of the mainframe
  screen; the detail panel says which machine and how far away. Before, a probe looked like an advanced uplink. For Lua:
  `cloud_mainframe.getNetwork()` now reports probes as `type = "probe"` (was `"advanced_uplink"`) with `target`.
- Map tiles on disk no longer grow forever: purging a mainframe deletes its cave slices, and tiles that were neither drawn
  nor shown for 30 days are deleted (new config `mapTileMaxAgeDays`, 0 keeps them).
- Production statistics: a huge stock change (thousands of item types at once, e.g. emptying a drive) no longer creates
  a short-lived statistics entry for every changed item; only the items that will be tracked are created.
- CC: Tweaked wired networks: an uplink on a computer now also shows cards for the machines the computer reaches through
  its wired modems and networking cable – the same cards an uplink on each machine would show, with the same controls and
  permissions (up to 8 per uplink, new config `wiredMachineCards`). Lua bridge widgets (`itemSearch`, `watchlist`, `jobs`)
  accept a bridge on the computer's cable network when the uplink sits directly on the computer.
- Railcraft Reborn: new cards for iron and steel tanks, coke ovens and blast furnaces. Like the steam boiler, an uplink
  or a Cloud Probe on any block of the formed multiblock shows the whole structure (fill and fluid; cooking progress,
  creosote and output; smelting progress, fuel, output and slag).
- Dashboard: buttons take the colour picked for them in the layout editor, also the buttons of Cloud Buttons (which
  were always cyan); purple and orange work as button colours too, readable in the dark and the light theme.
- Discord bot deployment: a NetworkPolicy (nothing in; out only DNS and HTTPS to public addresses) and how to pin the
  image by digest (`discord-bot/README.md`); the image workflow shows the digest in its summary.
- Dashboard: the storage browser and the "Watch an item" sheet keep their height while you type a filter; their top edge no longer jumps up and down as the results change.

### Security review before the release
- API keys end with the browser that created them: revoking a browser (in game, `/cccloud devices revoke`, the Account
  page) also revokes the API keys made with it, so a lost phone cannot keep control through a key. The key list no longer
  shows other players' IP addresses to moderators.
- Cloud Probe: the target is checked on every read and action, not only when linking – a lower `probeRange` applies to
  probes linked before, a chunk another team claims stops the reading, and a probe moved with its data (contraptions,
  block movers) forgets its target. Linking checks claims and spawn protection again; a picked machine must be handed to
  a probe within 10 minutes.
- Creative players without op can no longer place CC: Cloud blocks with copied block data (made-up targets, links or ids).
- Map slices: a chunk claimed by another team is also removed from tiles that were cached before the claim.
- Dashboard: a saved layout with overlapping cards can no longer make the dashboard hang (big layouts are placed in one
  pass); the 3D view's cached blocks are deleted as soon as the role loses "See coordinates".
- Smaller limits: at most 256 map tiles wait for the server, screen actions are limited per player, and before login a
  compressed WebSocket message may not inflate beyond 2 KB.

### Live recipes in the dashboard docs – right grids on modpack servers
- The dashboard's recipes now come from the server: packs that change CC: Cloud recipes with datapacks, KubeJS or
  CraftTweaker (All the Mods, …) no longer get the mod's default grids in `/docs`. A changed recipe carries the badge
  "Changed by this server/modpack" (the default one click away), a removed one "Not craftable on this server", a
  recipe the pack added for one of our items "Added by this server/modpack"; conditional variants that do not load on
  this server (AllTheModium vs. `*_fallback`) shrink to one line. Without a server (offline) the defaults show as before.
- New read-only endpoint `GET /api/recipes`: public like the docs and item icons (game data only; LAN-only rule,
  60 requests per minute per IP), only our items' recipes, built once per recipe reload (`/reload`, KubeJS) and cached.
- The website's recipes page says that it shows the defaults. The recipes page ends with "For pack makers": every
  recipe id, the `c:` tags (AlmostUnified), the AllTheModium / `*_fallback` variants, removing a recipe with a
  datapack, a KubeJS example, and that the FTB Quests chapters use items, not recipes.

### Big bases and big servers
- Hundreds of machines per mainframe, many mainframes and many browsers: on the scale benchmark (500 + 10 × 100
  devices, 100 rules, 50 browsers) CC: Cloud's server-thread time under load went from 6.4 to 1.6 ms per tick on average
  (p95 18 → 4 ms); a single mainframe with 500 devices and 10 browsers costs about 0.5–1 ms per tick. Network
  recomputes, redstone cards and history sampling no longer cause 30+ ms ticks.
- Dashboard: one message per update batch instead of one per value (5 800 → 12 messages per second for a big base),
  compressed WebSocket (`webCompression`, the 1.1 MB snapshot of a 500-device base is 112 KB on the wire), only the
  changed cards render again, cards far off screen render when they come near, big pages lay out in milliseconds instead
  of a minute: a 500-device mainframe shows its cards after 0.3 s (the old dashboard never finished rendering it).
- Fixed for big bases: the mainframe screen of a big network stayed empty (its view was over the packet limit), the
  Cloud Tablet never got a big base's snapshot (over the payload limit), browsers were disconnected as "too slow" right
  after a big snapshot, layouts with more than 256 cards could not be saved, only 256 cards of an unloaded base survived
  a restart.
- When many rules run in the same second, the server log gets one line for all of them.
- New config: `webCompression` (on), `historyMaxTotalMB` (128 MB of long-term statistics for all mainframes together).
- For developers: `./gradlew runGameTestServer -PscaleTest` (docs/SPEC.md "Scaling"), `tools/e2e/scale-render.mjs`.

### Cloud Redstone devices – a lamp on your phone without a computer
- Four small blocks that are linked with the Link Card like an uplink – no computer, no Lua, no channels:
  **Cloud Switch** (on any face like a lever, strong into its block and weak around; on/off or analog 0–15),
  **Cloud Button** (a pulse of 2–40 ticks), **Cloud Lamp** (light 0–15 set from the dashboard, optionally also lit by
  redstone) and **Cloud Sensor** (reads 0–15, also right after a world load). Right-click switches, sneak + right-click
  opens a small screen (name, group, mode, pulse, PIN/confirm, connection).
- Devices with the same group share one card (e.g. "Hall" with six lamp switches and All on / All off); devices without
  a group go to the mainframe's automatic "Redstone" card. The cards are normal cards: layout editor, Cloud Tablet,
  Cloud Display, share links, rules (e.g. "when the door sensor is on → push"), scenes, the public API and history
  (lamp light, sensor level). Rules and scenes follow a device to its new card when its group changes.
- Controls need "Switch redstone"; PIN and confirmation per device; at most 4 dashboard changes per second and device.
  A device counts 0.25 of the mainframe's capacity and costs 1 FE/t (range 32 blocks, radio only; all in the config).
  Shown on the network map (rename/regroup there), in the 3D view, the Cloud Analyzer and Jade.
- Cheap recipes from a lever / stone button / comparator / redstone lamp and prismarine crystals; new dashboard icons
  lever, button, lamp and sensor. Docs page "Redstone devices" (EN/DE), FTB Quests quests.

### Cloud Probe – read machines built into walls
- **Cloud Probe** (new block): reads exactly one machine up to 8 blocks away (server config `probeRange`, max 16) as
  if an uplink were attached to it – for machines built into walls or with every face taken by pipes and cables.
  Link Card: sneak + right-click the machine, then right-click the probe; claims and spawn protection are respected
  (the click is a normal interaction), only the picking player can use it, the uplink screen shows what it reads and
  can clear it, the Cloud Analyzer draws a line to the machine. Expensive on purpose: Advanced Cloud Uplink, Cloud Core,
  an eye of ender and 6 vibranium ingots (without Allthemodium: diamonds and netherite scrap); counts as 2 devices and costs
  24 FE/t (config). Normal uplinks stay adjacent-only.
- The uplink screen says when a machine exposes nothing on the touched face but does on another ("attach to another
  side (e.g. top) or use a Cloud Probe"). Cards already read side-configured machines through their internal view.
- Uplinks on a Productive Metalworks foundry part (tank, drain, capacitor) or a Productive Farming hatch show the
  controller's card, like Powah reactor parts, Advanced AE and Railcraft boilers already did.

### Visual polish: compact uplinks, quieter JourneyMap
- **Compact uplink**: on faces that cannot carry the 14x14 plate – slab sides, tray-height machines such as Energized
  Power solar panels, carpet-height blocks – the uplink becomes a small module on the visible part of the face instead
  of a plate sticking out like a sign. Chosen automatically from the attached block's shape, follows it when that block
  changes, and fixes itself in existing worlds after loading. The hitbox matches. Top and bottom faces only take the
  plate: placing an uplink on top of a slab or solar panel is refused with a hint ("Attach the uplink to the side of
  this block"); uplinks that already sit there keep working.
- **JourneyMap**: by default only mainframes and Ender Relays become waypoints (client config
  `journeyMapWaypointTypes` adds relays, uplinks, bridges), all in one waypoint group "CC: Cloud" that JourneyMap can
  hide at once; only mainframes get the in-world marker and beam; names are the card title (computer label) or the
  block name instead of "CC: Cloud – Mainframe @ x y z: uplink".

### v0.10 – Scenes, schedules, production statistics, public API
- **Scenes**: one named button that runs several actions in order (widgets on any card, redstone, crafting, alerts,
  the dashboard switch) with delays counted in server ticks, optional confirmation and PIN. Every step is checked
  against the rights of whoever pressed it, so a scene never does more than its presser could by hand; saving needs
  every permission the steps need. Scenes show up as a Scenes card (move the buttons anywhere in the layout editor) and
  work on the Cloud Tablet and the Cloud Display; the Scenes page edits them with the rule pickers and test-runs them
  with a result per step.
- **Schedules** as rule triggers: weekdays + time (server time zone), every N minutes, and in-game time with presets
  (dawn, noon, dusk, midnight). After a restart at most one missed run is caught up; schedules of unloaded mainframes
  are skipped and logged once. A rule can run a scene (with the scene owner's rights, never a PIN scene). Limits per
  mainframe and a minimum interval in the server config.
- **Production statistics** for AE2 and Refined Storage: items gained, consumed and crafted per minute and per hour,
  top producers and consumers, an item view ("what is eating my iron"), the energy flow of all energy cards, charts,
  and pinned rates as a Production card. Sampled once a minute from the bridges' item index with bounded memory; only
  who may search a storage sees its numbers.
- **Public API v1** (off by default): per-player API keys bound to one mainframe with scopes, optional expiry and IP
  allow-list, `/api/v1` REST routes (sections, widget values, storage search, production, scenes), a read-only
  Server-Sent Events stream, an OpenAPI description, rate limits, audit log; keys never get more than their owner's
  live rights and never reach PIN-protected controls. New permission `api.keys` and server node `cccloud.api.keys`.
- Docs (EN/DE): scenes, schedules, production statistics and a Public API page with curl, Home Assistant and a
  Discord bot example; handbook regenerated.

### Mainframe removal is no longer final
- A broken Cloud Mainframe drops its item with its identity (tooltip: id and owner). Placing it again – anywhere – brings
  back the same mainframe with its devices, accounts, PIN, layout, rules, scenes and API keys, still owned by its
  owner; uplinks and bridges reconnect. Upgrade cards still drop separately.
- Nothing is deleted at once: the data is kept for `mainframeRetentionDays` (default 7), the dashboard shows the
  mainframe as "Removed" with the deletion date. `/cccloud mainframe recover` gives owners their item back after a
  creative break (server admins always); `/cccloud mainframe purge <id>` deletes it earlier.
- Misclick guard (`mainframeBreakProtection`, default on): in creative the mainframe only breaks while sneaking; in
  survival only its owner, its admins and server admins can break it.

### 3D blocks and map tiles load in seconds
- The 3D view's blocks loaded one 16³ section per request, and every request also counted against the 120 API requests
  per minute per IP: the showcase base (536 sections) showed "Loading blocks 10 %" for minutes. The dashboard now
  asks for up to 64 sections per request (a compact binary batch, gzip), nearest to the mainframe first; the limit
  counts sections (2048 per device, refilled at 256 per second), so a base loads without waiting. Measured on the
  showcase world: the whole base in 2.2 s instead of 3.5 minutes (9 requests instead of 952), first blocks after 0.4 s,
  11 KB instead of 121 KB, and the server thread spends 15 ms (4–5 ms with warm caches) instead of 127 ms on it.
- This browser keeps the blocks (IndexedDB): reopening 3D shows the base at once (0.3–0.5 s) and the server only
  confirms unchanged sections. Removing the mainframe from the browser removes them too.
- Meshing runs in a small pool of workers with a 4× faster mesher, each region is meshed about once instead of five
  times, region meshes are merged (draw calls 183 → 108, triangles −15 %), and the loading line says what is
  happening (loading, updating, waiting for the server, building).
- Server: the server thread only copies the block-state containers of the asked sections (microseconds each); hashing,
  building and encoding run in the background, and the cache is checked against the blocks themselves, so changes
  that fire no neighbor update (block movers, `/setblock` variants) show too. Map tiles: the server thread copies the
  chunks' block states, sampling and PNG encoding run in the background, cached tiles are read from disk in the
  background (server thread per tile 2.3 → 1.0 ms; all 20 showcase tiles in 0.6 s, and they no longer wait for the
  API limit after the 3D view).
- `/cccloud map stats [reset]` (server admins) shows requests, cache hits, server-thread time per tick and bytes for
  the map tiles and the voxels. `tools/showcase/loadbench.mjs` measures the loading on the showcase world.

### Fixes
- Script Store: `door-controller` 1.0.1 no longer passes `icon` to `cloud.group()` (groups take `page` and `cols`; the
  card shows its first widget's icon), which the mod refused at start. A unit test now runs every store script on CC's
  Lua VM against the mod's real widget validation, with one dashboard action per control.
- Wireless redstone: a transmitter samples its input on its first tick after loading, so a channel driven by a lever
  that is already on is correct after a world load (it stayed at 0 until something changed next to the transmitter).
- Auto-stock no longer fills the crafting jobs with "failed (no_cpu)" rows while every crafting CPU is busy: the request
  waits as one "Waiting for CPU" row per item, is planned again after the 30 s cooldown and never counts as a failure.
  While AE2 has no idle CPU nothing is planned at all. Same logic for the ME and RS bridges and in the dashboard mock.
- Dashboard: Chrome sometimes got an empty response on the first load. A tab alone opens 7–8 connections, and the
  9th connection from an IP was closed without an answer. The limits are now 24 connections per IP and 256 in total,
  and a connection slightly over a limit gets `503` with `Retry-After` instead of an empty response (docs/SECURITY.md).
- Jade: the tooltip plugin failed to load with Jade 26.1.12 ("Data providers cannot implement IComponentProvider since
  Minecraft 1.21.6"). The network lines now come from a separate server data provider and client tooltip provider; a
  unit test checks that rule on the compiled classes. `-PintegrationMods=jade` puts Jade into the dev runs.
- Cloud Displays no longer reset to 1×1 ("was malformed") when a world loads: the block saved its position in the wall
  as `x`/`y`, which the chunk save overwrites with the block's coordinates. The index is now saved as
  `index_x`/`index_y`; walls saved by 0.9.0 join up again by themselves. The showcase builder writes the new keys.

## 0.9.0 – first public release candidate

Minecraft 26.1.2, NeoForge 26.1.2.109+, CC: Tweaked 1.120.0+. This release bundles everything built in the
milestones below.

### v0.1 – Mainframe, uplinks, dashboard
- **Cloud Mainframe** (two blocks tall) and **Cloud Uplinks** that attach to CC: Tweaked computers as the
  `cloud_uplink` peripheral; Lua scripts declare widgets (buttons, toggles, sliders, gauges, labels, charts, …).
- A **web server inside the mod** (HTTP + WebSocket, same origin) serves a mobile-first dashboard (Preact PWA).
- Devices pair with a code and an in-game approval; tokens are hashed, PINs protect critical widgets; LAN only by
  default, strict validation and rate limits everywhere.

### v0.2 – Bridges and custom dashboards
- **ME Cloud Bridge** (AE2) and **RS Cloud Bridge** (Refined Storage) as optional dependencies: item search,
  crafting, watchlists, job lists.
- Lua API v2: pages, groups, more widget types; `cloud.ui` helper library, `cloud-demo` and `cloud-storage` in the
  CC ROM; dashboard edit mode with a shared per-mainframe layout.

### v0.3 – Less setup
- Automatic **Computer card** for uplinks on computers (power, redstone per side) – no Lua needed.
- In-game screens for mainframe and uplink, a setup guide in the dashboard, bilingual docs (English/German).
- **Item icons** rendered by game clients and stored per mod version; mainframe **power (FE)**.

### v0.4 – Network
- Ranges, **Cloud Relays** (normal, advanced, ender), routing and power scaling by distance and load.
- **Network map** in the dashboard (topology and 2D map) and a power breakdown.

### v0.5 – Integrations, rules, push, terminal
- **Ready-made device cards** for machines from many mods (energy, Powah, Ender IO, Energy Meter, Hostile Neural
  Networks, Productive Bees, MFFS, ME Requester, …).
- Mainframe cards: **Server** (TPS/MSPT, players, memory), FTB Chunks claims, Simple Backups; FTB Teams trust.
- **Rules** (When → If → Then) with loop protection and run limits; **push notifications** to Discord, ntfy or
  webhooks with SSRF protection.
- **Script import**, a **browser terminal** and a **Lua editor** for computers behind an uplink.
- **Long-term statistics** for numeric widgets and storage items, with CSV export.
- **Storage card v2**: auto-stock (level maintainer), craft preview, crafting CPUs with cancel, fluids.

### v0.6 – Accounts and permissions
- One login per player for all mainframes, device management, **roles** (viewer, operator, admin, owner) with
  **fine-grained permissions** (allow/deny per grant and team rank), NeoForge permission nodes, team providers
  (scoreboard teams, FTB Teams).
- Read-only **share links** with expiry, viewer limit and hidden numbers.

### v0.7 – Upgrades and in-game devices
- **Mainframe upgrades** (range, capacity, efficiency, memory, Quantum Core), an optional **Chunk Anchor** card,
  **wireless redstone** channels.
- **Cables**: CC: Tweaked wired networks and our own Fiber Cable, Fiber Junction and Ender Fiber Link.
- **Cloud Tablet** and **Cloud Display** (multiblock) show the dashboard in game; the **Cloud Analyzer** shows the
  network in the world.
- Dashboard: 3D network view, map tiles (surface and cave slices), voxel view of the base (exposed blocks only,
  no X-ray), WYSIWYG layout editor (layout schema v2) and cached sections of unloaded chunks.

### v0.8 – All the Mods 11, wave 2 and 3
- Storage cards for Functional Storage, Sophisticated Storage, Occultism and DimStorage; Advanced AE quantum
  computers; QuarryPlus; Apothic Spawners, Gateways to Eternity, Easy Villagers; Iron Furnaces, Cobblegen Galore,
  Productive Metalworks/Farming, Agritech, Railcraft; Waystones and FTB Quests cards; Super Factory Manager,
  Modular Routers, Integrated Dynamics; generic Tank card (opt-out with `#cccloud:no_generic_card`), Witchery,
  Forbidden & Arcanus, Pylons, Ars Magica Legacy; JourneyMap waypoints.
- In-game **handbook** (GuideMe) generated from the dashboard docs; **KubeJS** bindings.

### Also in 0.9.0
- **Script Store** support on the server: config `scriptStore` / `scriptStoreUrl`, public `GET /api/config`,
  installed store scripts remembered per computer.
- Voxel view stage 2: **block textures** uploaded by game clients and served as an atlas.
- Release metadata, GitHub Actions build and release workflow.
