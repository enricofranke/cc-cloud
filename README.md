<div align="center">

<a href="https://cccloud.dev"><img src="docs/readme/hero.png" width="100%" alt="CC: Cloud – your base, in any browser. Build a Cloud Mainframe, stick uplinks on your machines and (with CC: Tweaked) computers, and your Minecraft server serves a live dashboard to your phone or PC."></a>

**[Website](https://cccloud.dev)** &nbsp;·&nbsp; **[Docs](https://cccloud.dev/en/docs/)** &nbsp;·&nbsp; **[Download](https://cccloud.dev/en/download/)** &nbsp;·&nbsp; **[Script Store](https://cccloud.dev/en/store/)** &nbsp;·&nbsp; **[Discord](https://discord.gg/4fnQcvbzg6)**

[![Minecraft 26.1.2](https://img.shields.io/badge/Minecraft-26.1.2-5fd35f?style=for-the-badge&labelColor=161b21)](https://cccloud.dev/en/download/)
[![NeoForge](https://img.shields.io/badge/NeoForge-26.1.2.109%2B-ddd771?style=for-the-badge&labelColor=161b21)](https://neoforged.net)
[![CC: Tweaked](https://img.shields.io/badge/optional-CC%3A%20Tweaked%201.120%2B-5ec8e5?style=for-the-badge&labelColor=161b21)](https://modrinth.com/mod/cc-tweaked)
[![License MPL-2.0](https://img.shields.io/badge/license-MPL--2.0-8d99a6?style=for-the-badge&labelColor=161b21)](LICENSE)
[![Discord](https://img.shields.io/badge/Discord-join-5865F2?style=for-the-badge&logo=discord&logoColor=white&labelColor=161b21)](https://discord.gg/4fnQcvbzg6)

</div>

**Your whole Minecraft base, always in your pocket.** Build a **Cloud Mainframe**, attach **Uplinks** to your
machines (and computers), open the dashboard on your phone or PC – and flip switches, watch your reactor, search your ME
system or start a craft from anywhere in your home network. The dashboard is served by the mod itself on your own server,
with no account. For the road, the free and optional [CC: Cloud Connect](https://cccloud.dev/en/docs/security/#connect)
gives it an HTTPS address without port forwarding.

> [!NOTE]
> CC: Cloud includes its own **Cloud Computers**, Lua shell, browser terminal and editor. Run Lua and
> [WebAssembly](wasm/assemblyscript/README.md) on a computer or use Cloud Scripts on a mainframe.
> Add **[CC: Tweaked](https://modrinth.com/mod/cc-tweaked) 1.120.0+** on the client and server for ComputerCraft
> programs, the `cloud_uplink` peripheral, Script Store installs and CC cables. For Minecraft 26.1.2
> CC: Tweaked is published on Modrinth only – download it there and put the jar into your `mods/` folder (also when you
> use the CurseForge app).

<p align="center"><img src="docs/readme/how.png" width="100%" alt="How it works: 1. Place a Cloud Mainframe – it hosts your dashboard and shows its address and a pairing code. 2. Stick on an Uplink and link it with the Link Card – it shows up as a card. 3. Pair your browser: open the address, type the code, click Allow in game."></p>

## Features

<a href="https://cccloud.dev/en/features/"><img src="docs/readme/feature-1.png" width="100%" alt="Zero code: cards that build themselves. An uplink on a computer shows power and redstone sides; an uplink on a machine gets a ready-made card for 40+ mods."></a>
<a href="https://cccloud.dev/en/features/"><img src="docs/readme/feature-2.png" width="100%" alt="AE2 and Refined Storage: search every item, start crafting jobs and watch stock levels with alerts from your phone."></a>
<a href="https://cccloud.dev/en/features/"><img src="docs/readme/feature-3.png" width="100%" alt="A real network: ranges, relays, Ender Relays across dimensions, and your base as topology, terrain map and 3D view."></a>
<a href="https://cccloud.dev/en/features/"><img src="docs/readme/feature-4.png" width="100%" alt="For scripters: your own dashboard in a few lines of Lua with the cloud.ui helper, then arrange it in the browser's edit mode."></a>
<a href="https://cccloud.dev/en/features/"><img src="docs/readme/feature-5.png" width="100%" alt="Secure by default: LAN-only, in-game approval for every browser, hashed tokens, PINs, roles, teams and permission mods."></a>

| | |
|---|---|
| 🖥️ **Zero-code cards** | An uplink on a computer shows power and all six redstone sides instantly. An uplink on a machine shows a ready-made card – for [40+ mods](docs/COMPAT.md) of All the Mods 11 (Powah, Ender IO, Oritech, Mystical Agriculture, Railcraft, Productive Bees, …), plus generic Energy and Tank cards for everything else. Machines behind CC wired modems get cards too. |
| 💡 **Redstone devices** | Cloud Switch, Button, Lamp and Sensor: place, link with the Link Card, done – switch lamps and doors from your phone, get a push when someone steps into a room. |
| 🔎 **Cloud Probe** | Reads machines whose sides are all built in, from up to 8 blocks away – deliberately expensive, so it stays special. |
| 📦 **AE2 & Refined Storage** | Browse and search the whole network, item details with history, craft previews with missing items, CPUs and jobs, auto-stock rules that craft when stock runs low. |
| 🧩 **Custom dashboards** | A Lua API (`cloud.button`, `cloud.gauge`, `cloud.chart`, pages, groups …) and the `cloud.ui` helper. Arrange the live cards in the layout editor – drag, resize, styles, undo. |
| ⚙️ **Automation** | No-code rules (when → if → then), scenes (one button, many actions), schedules, push notifications to Discord, ntfy or webhooks, long-term history with CSV export. |
| 📈 **Production stats** | Items and energy per minute for AE2 and RS – and "what is eating my iron". |
| 🔌 **Public API** | Opt-in REST API with scoped keys for bots and Home Assistant (off by default). |
| ⌨️ **For scripters** | A browser terminal for any computer, a Lua editor with a file tree, and the community **[Script Store](https://cccloud.dev/en/store/)** with signed, verified installs. |
| 📡 **Real network** | Ranges, relays, Ender Relays across dimensions, CC cables and fiber, mainframe upgrades up to the Quantum Core, topology, 2D map and a 3D view of your base. |
| 🔐 **Secure by default** | LAN-only, in-game approval for every new browser, roles with fine-grained permissions, PINs for critical controls, LuckPerms / FTB Ranks / FTB Teams, read-only share links. |
| 🎮 **In-game** | Mainframe and uplink screens in the CC: Tweaked look, Cloud Tablet, Cloud Display, Cloud Analyzer, a GuideME handbook, JEI, Jade and JourneyMap support. |
| 🧭 **Docs built in** | Bilingual (EN/DE) documentation at `/docs` on your own dashboard – works offline, shows your modpack's real recipes. |

<p align="center"><a href="https://cccloud.dev/en/docs/mods/"><img src="docs/readme/integrations.png" width="100%" alt="Integrations: works with the mods you already play – built and tested in All the Mods 11."></a></p>

<p align="center"><a href="https://cccloud.dev/en/store/"><img src="docs/readme/store.png" width="100%" alt="Script Store: install a dashboard with one click – reviewed community scripts you can check before installing."></a></p>

<p align="center"><a href="https://discord.gg/4fnQcvbzg6"><img src="docs/readme/app.png" width="100%" alt="Coming soon: the CC: Cloud app for iPhone and Android with push alerts straight from your Minecraft server."></a></p>

## Blocks

<p align="center">
  <img src="preview/renders/mainframe.png" width="760" alt="Cloud Mainframe">
</p>

| Block | What it does |
|---|---|
| **Cloud Mainframe** | 2 blocks tall. The heart of your network: hosts your dashboard section, needs FE power, has a redstone kill switch and a hologram that tells you its state. |
| **Cloud Uplink / Advanced Cloud Uplink** | A flat plate like a CC modem. Stick it on a computer (Lua or automatic card) or directly on a machine. |
| **ME / RS Cloud Bridge** | Joins your AE2 or Refined Storage network (only registered when the mod is installed). |
| **Cloud Relay / Advanced / Ender Relay** | Extend the range of your network; Ender Relays link dimensions. |
| **Cloud Switch / Button / Lamp / Sensor** | Small redstone devices without a computer: a lever, a button, a dimmable lamp and a signal reader. |
| **Cloud Probe** | Reads a machine a few blocks away when every side of it is built in. |

<p align="center">
  <img src="preview/renders/uplinks.png" width="760" alt="Cloud Uplinks">
  <img src="preview/renders/bridges.png" width="760" alt="Cloud Bridges">
  <img src="preview/renders/relays.png" width="760" alt="Cloud Relays">
  <img src="preview/renders/redstone_scene.png" width="760" alt="Cloud Redstone devices">
</p>

## Quick start

**Which file should I download?** [1.0.0-beta.2](https://github.com/enricofranke/cc-cloud/releases/tag/v1.0.0-beta.2) includes three files. Install only one jar and use the same build on the server and all clients.

| File | Take it when |
|---|---|
| `cccloud-<version>.jar` | you **play on your own server** or in singleplayer. With FTB Quests, its quest chapters are added by themselves. |
| `cccloud-<version>-modpack.jar` | you **make a modpack**: the same mod (same id and version), but it never touches the quest book. |
| `cccloud-quests-atm11-<version>.zip` | you make a modpack (or install the quests by hand): the quest chapters for your quest book. |

1. Install **CC: Cloud** (client and server) – from [the download page](https://cccloud.dev/en/download/) or the
   [GitHub releases](https://github.com/enricofranke/cc-cloud/releases).
2. Place a **Cloud Mainframe** and give it power (any FE source).
3. Stick a **Cloud Uplink** on a machine or a computer, and link it with the **Link Card** (right-click the mainframe, then the uplink).
4. Right-click the mainframe: it shows the dashboard address (e.g. `http://192.168.1.20:8787`) and a pairing code.
5. Open the address in your browser, enter the code and click **Allow** in the in-game chat or screen. Done – your
   machine or computer shows up as a card.

**Try a Cloud Computer.** Place one, right-click it and type `help`. Use `edit startup.lua` to create a program that
runs at boot. Attach a Cloud Uplink and link it to your mainframe to use the terminal and editor from the browser.

Want your own dashboard? With CC: Tweaked, run `cloud-demo` on the computer, or start from this:

```lua
local ui = require("cloud.ui")
local dash = ui.connect()

local temp = dash:gauge("temp", "Core temperature", { max = 1200, unit = "K", warn = 900, crit = 1100 })
dash:button("scram", "SCRAM", { color = "red", confirm = true, pin = true }, function(user)
  reactor.scram()
  dash:notify(user .. " pressed SCRAM", "crit")
end)

dash:every(1, function() temp:set(reactor.getTemperature()) end)
dash:run()
```

Full reference: [cccloud.dev/en/docs](https://cccloud.dev/en/docs/), `/docs` on your own dashboard, or `help cloud` in game.

### Quests (FTB Quests)

Two quest chapters for FTB Quests, made for All the Mods 11: **CC: Tweaked** (24 quests) and **CC: Cloud** (39 quests),
in English and German.

- **Own server or singleplayer (`cccloud-<version>.jar`):** nothing to do. On the first start with FTB Quests, before
  FTB Quests reads its quests, the mod adds both chapters to the quest book (`config/ftbquests/quests`; ATM11's Tech
  group, otherwise a new "CC: Cloud" group), and players receive them from the server. It makes a backup first, never
  replaces other quests or texts, leaves out its CC: Tweaked chapter when the pack has one (and until CC: Tweaked is installed), and acts only once: a
  chapter you delete stays deleted, and newer versions only update chapters nobody changed. The server log says what it
  did; `installQuests = false` in `cccloud-server.toml` turns it off.
- **Modpacks:** use `cccloud-<version>-modpack.jar` and ship the chapters from `cccloud-quests-atm11-<version>.zip` in
  your quest book, as they are or adapted (see [`integration/ftbquests`](integration/ftbquests/README.md)). With the
  standard jar, set `installQuests = false` in `defaultconfigs/cccloud-server.toml`.

## Hosting & security

- The dashboard listens on port **8787** and only accepts **LAN addresses** by default (Tailscale counts as private).
- Internet access is opt-in. Easiest and secure: **`/cccloud internet connect <name>`** gives the dashboard `https://<name>.cccloud.dev` with no port forwarding (CC: Cloud Connect). Or your own TLS, reverse proxy or tunnel – see [`docs/HOSTING.md`](docs/HOSTING.md).
- Every new browser needs in-game approval by a player with the right role. Tokens are hashed, bound to a player and re-checked live (bans, role changes).
- Server permissions via the NeoForge PermissionAPI (`cccloud.*` nodes) – works with LuckPerms and FTB Ranks.
- Threat model and reviews: [`docs/SECURITY.md`](docs/SECURITY.md) · Found a vulnerability? See [SECURITY.md](SECURITY.md) – please report privately.

## Performance & stability

Measured with the mod's own benchmarks in a real NeoForge server (10-core desktop CPU; a Minecraft tick has 50 ms):

| Scenario | Result |
|---|---|
| One mainframe, 500 devices, 10 open dashboards | **0.5–1 ms** per tick |
| Stress test: 1,500 devices on 11 mainframes, 100 rules, 50 browsers, ~5,500 value changes/s | **1.6 ms** per tick on average (was 6.4 ms before the scaling work) |
| Soak test: 6 hours, 20 browsers at once | 20 TPS throughout, **0 errors**, no memory growth |
| Dashboard of a 500-device base | first card after **0.3 s**, 12 messages/s per browser, 112 KB snapshot (compressed) |
| 3D view of a whole base (536 sections) | loads in **2 s**, reopens in under 1 s |

How it is measured, the remaining limits and the server settings for big bases: [`docs/SPEC.md` → Scaling](docs/SPEC.md) and
[Big servers](https://cccloud.dev/en/docs/security/#big-servers).

## Compatibility

- Minecraft **26.1.2**, NeoForge **26.1.2.109+**, Java **25**; optional: CC: Tweaked **1.120.0+**
- Built and tested against **All the Mods 11** (0.12.0-beta) with ~290 mods, and with 500 devices on one mainframe.
- Optional integrations activate automatically when the mod is present; nothing breaks without them.

## Community & contributing

- Help, ideas and showcases: the **[Discord](https://discord.gg/4fnQcvbzg6)**.
- Bugs and feature requests: [issues](https://github.com/enricofranke/cc-cloud/issues/new/choose).
- Code, docs and translations: see [CONTRIBUTING.md](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md).
- Script Store scripts: a pull request to [cc-cloud-scripts](https://github.com/enricofranke/cc-cloud-scripts) ([how to submit](https://github.com/enricofranke/cc-cloud-scripts/blob/main/CONTRIBUTING.md)).

<details>
<summary><b>Development</b></summary>

```bash
./gradlew build                     # mod jar in build/libs/
./gradlew runClient                 # dev client
./gradlew runGameTestServer         # GameTests (add -PstorageMods -PintegrationMods for AE2/RS and integrations)
cd cloud && npx pnpm@10 install && npx pnpm@10 dev   # dashboard with a mock server
```

- Mod code: `src/main/java/ai/ezfox/cccloud/`
- Dashboard (Preact PWA): `cloud/web/` – built into `src/main/resources/cccloud_web/`
- Art is generated pixel by pixel: `tools/gen_textures.py`, `tools/gen_models.py`, 3D preview in `preview/viewer.html`
- Spec: [`docs/SPEC.md`](docs/SPEC.md) · Build notes: [`docs/BUILD.md`](docs/BUILD.md) · FTB Quests chapters: [`integration/ftbquests/`](integration/ftbquests/)
- Script Store registry (scripts, validator, index builder): [cc-cloud-scripts](https://github.com/enricofranke/cc-cloud-scripts)

</details>

<details>
<summary><b>Roadmap</b></summary>

- [x] Mainframe, uplinks, Lua API, dashboard, in-game screens
- [x] AE2 / Refined Storage bridges, item icons, power, storage browser and auto-stock
- [x] Network ranges, relays, topology, 2D map and 3D voxel view
- [x] Roles, accounts, fine-grained permissions, teams, share links
- [x] Mod integrations: energy, machines, farms, quarries, spawners, storage controllers, waystones, quests (40+ mods)
- [x] No-code rules, push notifications, browser terminal & Lua editor, long-term history
- [x] Scenes, schedules, production statistics, public REST API
- [x] Cloud Redstone devices, Cloud Probe, live modpack recipes, big-server performance
- [x] Script Store with signed index and website
- [ ] Mobile app for iPhone and Android with push notifications
- [ ] Dashboard templates to import and share
- [ ] All the Mods pack submission

</details>

## Credits & license

CC: Cloud is made by **[Enrico Franke](https://enricofranke.com)** ([GitHub](https://github.com/enricofranke)) and
licensed under the [Mozilla Public License 2.0](LICENSE). All textures and models are original work.
Works with [CC: Tweaked](https://github.com/cc-tweaked/CC-Tweaked) by SquidDev and contributors – not affiliated with or
endorsed by the CC: Tweaked team, Mojang or Microsoft.
