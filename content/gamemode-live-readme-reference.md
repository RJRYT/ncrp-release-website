# New City Roleplay (NCRP)

> SA-MP (San Andreas Multiplayer) Roleplay Server — Gamemode Source  
> Branch: `live` | Version: V6.4  
> Developers: RJRYT, BO$$, LOKO | Codroid Developers  
> Website: https://ncrpsamp.xyz

---

## Table of Contents

- [About](#about)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Building (Compiling)](#building-compiling)
- [Running the Server](#running-the-server)
- [Server Configuration](#server-configuration)
- [Runtime Configuration](#runtime-configuration)
- [Architecture & Code Organization](#architecture--code-organization)
- [Includes & Dependencies](#includes--dependencies)
- [Plugins](#plugins)
- [Filterscripts](#filterscripts)
- [Testing](#testing)
- [Development Workflow](#development-workflow)
- [Security & Secrets](#security--secrets)
- [Troubleshooting](#troubleshooting)
- [License](#license)
- [Version History](#version-history)

---

## About

New City Roleplay (NCRP) is a full-featured SA-MP roleplay gamemode written in **Pawn**. It runs on the SA-MP multiplayer modification for Grand Theft Auto: San Andreas (v1.0).

This branch (`live`) represents the V6.x stable line of the project. Key gameplay systems include:

- Player registration, login, and spawn selection
- Inventory system with weight and slot limits
- Jobs (fuel, meatchop, mining, harvesting, etc.)
- Businesses and factions with private garages and vehicles
- Phone system with apps (GPS, Instagram, G Pay, True Caller, Wallet, messages, contacts, calls)
- Dynamic stock system for job items
- Housing, gang houses, and faction bases
- ATM and banking system
- Voice chat (SampVoice)
- Anti-cheat (nex-ac, crashdetect)
- Discord integration (discord-connector)
- Emotes system (/emote or Press H)
- Auto vehicle respawn/despawn system
- Speed cameras and turf wars

The script is reported to work on both mobile and PC SA-MP clients.

---

## Project Structure

```
NewCityRP/
├── samp-server.exe            # SA-MP server binary (Windows)
├── samp-server                # SA-MP server binary (Linux)
├── samp-npc.exe               # SA-MP NPC binary (Windows)
├── samp-npc                   # SA-MP NPC binary (Linux)
├── server.cfg                 # Main server configuration
├── server.windows.cfg         # Windows-specific server config
├── server.linux.cfg           # Linux-specific server config
├── README.md                  # This file
├── CHANGELOG.md               # Detailed version history (V6.04.1 to V6.06.1)
├── .gitignore                 # Git ignore rules
├── .vscode/
│   ├── tasks.json             # VS Code build & run tasks
│   └── settings.json          # VS Code settings
├── gamemodes/
│   ├── NewCityRP.pwn          # Main gamemode source (Pawn)
│   ├── NewCityRP.amx          # Compiled gamemode bytecode
│   └── module/
│       ├── Server/
│       │   ├── includes.inc   # Master include aggregator
│       │   ├── defines.inc    # Global constants/macros
│       │   ├── consts.inc     # Constant values
│       │   ├── enum.inc       # Player/enum definitions
│       │   ├── vars.inc       # Global variables
│       │   ├── colors.inc     # Color definitions
│       │   ├── attach.inc     # Object attachment helpers
│       │   ├── thread.inc     # Threading helpers
│       │   ├── mysql.inc      # MySQL database setup
│       │   ├── dccmd.inc      # Discord commands
│       │   └── ...
│       ├── TextDraw/
│       │   ├── Phone/
│       │   │   ├── G Pay/
│       │   │   ├── Instagram/
│       │   │   ├── GPS/
│       │   │   ├── Wallet/
│       │   │   ├── True Caller/
│       │   │   └── Theme/
│       │   ├── speedo.inc
│       │   ├── refuel.inc
│       │   ├── dmv.inc
│       │   ├── bank.inc
│       │   ├── atm.inc
│       │   ├── login.inc
│       │   ├── intro.inc
│       │   ├── notify.inc
│       │   └── ... (see gamemodes/module/TextDraw/)
│       ├── Map/
│       │   ├── mining.inc
│       │   ├── mechanic.inc
│       │   ├── meatchop.inc
│       │   ├── hospital.inc
│       │   ├── muthuk.inc
│       │   ├── xmasncrp.inc
│       │   ├── RemoveBuilding/
│       │   └── ... (see gamemodes/module/Map/)
│       ├── Vehicle/
│       │   ├── rjr.inc
│       │   ├── raju.inc
│       │   └── cruz.inc
│       ├── intro.inc
│       └── anims.inc
├── filterscripts/             # Auxiliary SA-MP filterscripts
│   ├── clientcheck.pwn        # Client version checking
│   ├── map.pwn                # Map utilities
│   ├── ChatBotV1.pwn
│   ├── ChatBotV2.pwn
│   ├── cameditor.pwn
│   ├── holdWeapon.pwn
│   ├── DCLogger.pwn
│   ├── npc.pwn
│   └── ...
├── pawno/
│   ├── pawncc.exe             # Pawn compiler (Windows)
│   ├── pawnc.dll
│   ├── pawn.json
│   ├── settings.ini
│   └── include/               # Third-party & custom includes
│       ├── a_samp.inc         # Core SA-MP natives
│       ├── streamer.inc
│       ├── textdraw-streamer.inc
│       ├── sscanf2.inc
│       ├── mysql.inc / a_mysql.inc
│       ├── FCNPC.inc
│       ├── nex-ac.inc
│       ├── crashdetect.inc
│       ├── GPS.inc
│       ├── sampvoice.inc
│       ├── Pawn.CMD.inc
│       └── ... (see pawno/include/)
├── plugins/                   # SA-MP server plugins (.dll / .so)
│   ├── crashdetect.dll/.so
│   ├── sampvoice.dll/.so
│   ├── pawncmd.dll/.so
│   ├── textdraw-streamer.dll/.so
│   ├── sscanf.dll/.so
│   ├── FCNPC.dll/.so
│   ├── mysql.dll/.so / mysql_static.dll/.so
│   ├── Whirlpool.dll/.so
│   ├── SKY.dll/.so
│   ├── streamer.dll/.so
│   ├── bscrashfix.dll/.so
│   ├── discord-connector.dll/.so
│   ├── nativechecker.dll/.so
│   └── ...
├── scriptfiles/
│   ├── server.ini             # Runtime stock & feature toggles
│   ├── README.md
│   ├── nex-ac_settings.cfg
│   └── ...
├── logs/
│   ├── errors.log             # Runtime error log
│   └── plugins/               # Plugin-specific logs
│       └── discord-connector.log
├── server_log.txt             # Console output log
├── samp.ban                   # Ban list
├── mysql_log.txt              # MySQL query log
└── log-core.dll/.so           # Core logging library
```

---

## Prerequisites

| Component | Requirement |
|-----------|-------------|
| Operating System | Windows or Linux (binaries included for both) |
| GTA: San Andreas | Version 1.0 (US or EU) |
| SA-MP Client | 0.3.7 or compatible |
| Pawn Compiler | Included at `pawno/pawncc.exe` |
| Database | MySQL or MariaDB (required by the gamemode) |

---

## Installation

1. **Clone or download** this repository to your server machine.
2. **Ensure GTA: SA v1.0** is installed and the SA-MP client is available for testing.
3. **Set up a MySQL/MariaDB database** and update connection details in `gamemodes/module/Server/mysql.inc`.
4. **Place the server files** in your SA-MP server directory alongside `samp-server.exe` (or `samp-server` on Linux).
5. **Compile the gamemode** (see [Building](#building-compiling)).
6. **Configure `server.cfg`** with your desired settings (see [Server Configuration](#server-configuration)).
7. **Configure `scriptfiles/server.ini`** for runtime stock levels and toggles.
8. **Start the server** (see [Running the Server](#running-the-server)).

---

## Building (Compiling)

The gamemode source is `gamemodes/NewCityRP.pwn`. It compiles to `gamemodes/NewCityRP.amx` using the included Pawn compiler.

### Option 1: VS Code (Recommended)

Open the project in Visual Studio Code and run the default build task:

1. Press `Ctrl+Shift+B`
2. Select **Compile Script** (it is already set as the default build task)

This executes:
```
pawno/pawncc.exe <file> --% -Dgamemodes -;+ -(+ -d3
```

### Option 2: Command Line

**Windows:**
```cmd
pawno\pawncc.exe gamemodes\NewCityRP.pwn --% -Dgamemodes -;+ -(+ -d3
```

**Linux:**
```bash
./pawno/pawncc gamemodes/NewCityRP.pwn -Dgamemodes -;+ -(+ -d3
```

### Compiler Flags Used

| Flag | Meaning |
|------|---------|
| `-Dgamemodes` | Defines the `gamemodes` preprocessor constant |
| `-;+` | Enables compact include mode |
| `-(+` | Enables debug information |
| `-d3` | Sets debug level to 3 |

On successful compilation, `NewCityRP.amx` is generated in `gamemodes/`.

---

## Running the Server

### Option 1: VS Code

Run the **"start samp"** task:

1. Press `Ctrl+Shift+P`
2. Type "Tasks: Run Task"
3. Select **start samp**

This executes `./samp-server.exe`.

### Option 2: Command Line

**Windows:**
```cmd
samp-server.exe
```

**Linux:**
```bash
./samp-server
```

### Connecting In-Game

Launch GTA: SA with the SA-MP client and connect to:
```
localhost:7777
```
(or replace `localhost` with your server's public IP if connecting remotely)

The server will load `gamemode0 NewCityRP` as defined in `server.cfg`.

---

## Server Configuration

`server.cfg` is the primary server configuration file. Key settings:

```text
[Configuration example omitted from this public reference copy; use sanitized local configuration.]
```

### Important Fields

| Setting | Default | Description |
|---------|---------|-------------|
| `rcon_password` | `2255` | Remote console password — **change this before production** |
| `maxplayers` | `502` | Maximum player slots |
| `port` | `7777` | UDP game port |
| `hostname` | `NEW CITY ROLEPLAY [NCRP]` | Server name shown in server browser |
| `gamemode0` | `NewCityRP` | Gamemode to load on startup |
| `filterscripts` | `map clientcheck` | Filterscripts to load alongside the gamemode |
| `plugins` | *(list)* | SA-MP plugins to load (must match `.dll`/`.so` files in `plugins/`) |
| `announce` | `0` | Whether to announce to SA-MP master list |
| `discord_bot_token` | *(set)* | Discord bot token for the connector plugin — **treat as secret** |
| `weburl` | `https://ncrpsamp.xyz` | Server website URL |

> **Security Warning:** `server.cfg` contains a Discord bot token and RCON password. Do not commit these to public version control. Use environment variables or a secrets manager in production.

---

## Runtime Configuration

`scriptfiles/server.ini` controls runtime stock levels and feature toggles:

| Key | Description |
|-----|-------------|
| `SeedsStock` | Seed item stock for farming jobs |
| `CrackStock` | Crack item stock |
| `EphedrineStock` | Ephedrine item stock |
| `MeatsStock` | Meat item stock |
| `CropsStock` | Crop item stock |
| `FishStock` | Fish item stock |
| `DoubleXP` | Double experience toggle (0 = off) |
| `AutoNameChange` | Automatic server name changer |
| `CustomName` | Custom server name toggle |
| `CustomServerName` | Custom server name string |

Edit this file to adjust job economy and server behavior without recompiling.

---

## Architecture & Code Organization

### Language

**Pawn** — a C-like scripting language used by SA-MP.
Source files use the `.pwn` extension; compiled bytecode uses `.amx`.

### Main Entry Point

`gamemodes/NewCityRP.pwn` is the primary gamemode. It includes modular definitions from `gamemodes/module/`.

### Master Include

`gamemodes/module/Server/includes.inc` aggregates all core includes:

```pawn
#include <a_samp>
#include <nex-ac>
#include <crashdetect>
#include <a_actor>
#include <BustAim>
#include <a_http>
#include <a_mysql>
#include <a_objects>
#include <foreach>
#include <selection>
#include <memory>
#include <sscanf2>
#include <streamer>
#include <Pawn.CMD>
#include <sampvoice>
#include <progress2>
#include <eSelection>
#include <callbacks>
#include <SKY>
#include <colandreas>
#include <mapandreas>
#include <weapon-config>
#include <tp>
#include <FCNPC>
#include <textdraw-streamer>
#include <mxINI>
#include <crashdetecter>
#include <OnPlayerFakeKill>

#pragma warning disable 239
#pragma warning disable 214
```

### Server Module (`gamemodes/module/Server/`)

| File | Purpose |
|------|---------|
| `defines.inc` | Global constants and macros |
| `consts.inc` | Constant values |
| `enum.inc` | Player data enums and structures |
| `vars.inc` | Global variables |
| `colors.inc` | Color definitions for UI and chat |
| `attach.inc` | Object attachment helpers |
| `thread.inc` | Threading / asynchronous helpers |
| `mysql.inc` | MySQL database connection and queries |
| `dccmd.inc` | Discord bot command definitions |
| `includes.inc` | Master include aggregator |

### TextDraw Module (`gamemodes/module/TextDraw/`)

Contains UI definitions for:
- Phone apps (Home, G Pay, Instagram, GPS, True Caller, Wallet, Theme)
- Login, intro, bank, ATM, DMV, hacking, influence, ID card
- Speedometer, refuel, blood, notify, alert, centerlock
- Radio (home, connect, channel)
- ChatBot, bottom bar (player/global), others

### Map Module (`gamemodes/module/Map/`)

Contains object placement and `RemoveBuilding` definitions for:
- 24/7 stores, airports, ammo-nations, ATMs, banks, black markets
- City hall, hospitals, police stations, garages, mechanic shops
- Faction bases, gang houses, businesses, and custom mappings (Muthuk, Glass Bridge, Food Court, Xmas, etc.)
- Mining, harvest, meatchop, mechanic bank locations

### Vehicle Module (`gamemodes/module/Vehicle/`)

| File | Purpose |
|------|---------|
| `rjr.inc` | Vehicle definitions |
| `raju.inc` | Vehicle definitions |
| `cruz.inc` | Vehicle definitions |

---

## Includes & Dependencies

Third-party Pawn includes located in `pawno/include/`:

| Include | Purpose |
|---------|---------|
| `a_samp.inc` | Core SA-MP natives |
| `streamer.inc` | Enhanced object/player streaming |
| `textdraw-streamer.inc` | Advanced textdraw streaming |
| `sscanf2.inc` | String parsing and command arguments |
| `mysql.inc` / `a_mysql.inc` | MySQL database integration |
| `FCNPC.inc` | NPC (footbot) control |
| `nex-ac.inc` | Anti-cheat system |
| `crashdetect.inc` | Crash detection and reporting |
| `GPS.inc` | GPS navigation |
| `sampvoice.inc` | Voice chat integration |
| `Pawn.CMD.inc` | Command processor |
| `colandreas.inc` | Collision detection |
| `mapandreas.inc` | Map object management |
| `socket.inc` | TCP/UDP socket communication |
| `SKY.inc` | Skybox / weather effects |
| `mxINI.inc` | INI file parsing |
| `a_actor.inc` | Actor handling |
| `a_http.inc` | HTTP requests |
| `a_objects.inc` | Object management |
| `foreach.inc` | Loop helpers |
| `selection.inc` | Selection dialogs |
| `memory.inc` | Memory utilities |
| `progress2.inc` | Progress bars |
| `eSelection.inc` | Enhanced selection |
| `callbacks.inc` | Callback management |
| `weapon-config.inc` | Weapon configuration |
| `tp.inc` | Teleport helpers |
| `crashdetecter.inc` | Crash detection |
| `OnPlayerFakeKill.inc` | Fake kill detection |
| `BustAim.inc` | Anti-aimbot |

---

## Plugins

Plugins listed in `server.cfg` and located in `plugins/`:

| Plugin | Purpose |
|--------|---------|
| `crashdetect` | Detects and reports Pawn crashes |
| `sampvoice` | In-game voice chat |
| `pawncmd` | Pawn command processing |
| `textdraw-streamer` | Enhanced textdraw rendering |
| `sscanf` | String formatting/parsing |
| `FCNPC` | NPC pedestrians/bots |
| `mysql` / `mysql_static` | MySQL database client |
| `Whirlpool` | Cryptographic hashing |
| `SKY` | Sky rendering |
| `streamer` | Object/streamer plugin |
| `bscrashfix` | Crash fix for specific bugs |
| `discord-connector` | Discord bot integration |
| `nativechecker` | Native function validation |

> Ensure the correct plugin extension (`.dll` on Windows, `.so` on Linux) matches your server OS.

---

## Filterscripts

Filterscripts listed in `server.cfg` (`map clientcheck`) and located in `filterscripts/`:

| Filterscript | Purpose |
|--------------|---------|
| `clientcheck.pwn` | SA-MP client version verification |
| `map.pwn` | Map utilities |
| `ChatBotV1.pwn` / `ChatBotV2.pwn` | In-game chat bots |
| `cameditor.pwn` | Camera editor tool |
| `holdWeapon.pwn` | Weapon hold animation |
| `DCLogger.pwn` | Discord logging |
| `npc.pwn` | NPC management |

---

## Testing

There is **no automated test suite** (no `package.json`, Jest, Pytest, etc.) in this project. Testing is performed manually:

1. **Compile** the gamemode (see [Building](#building-compiling)).
2. **Start** the server (see [Running the Server](#running-the-server)).
3. **Connect** with an SA-MP client to `localhost:7777`.
4. **Verify** gameplay systems: login/register, jobs, inventory, phone, businesses, factions, etc.

### Logs

- `logs/errors.log` — Runtime error log (crashdetect output)
- `logs/plugins/discord-connector.log` — Discord connector logs
- `server_log.txt` — Server console output
- `mysql_log.txt` — MySQL query log

---

## Development Workflow

1. **Edit** a `.pwn` or `.inc` file under `gamemodes/module/`, `gamemodes/NewCityRP.pwn`, or `filterscripts/`.
2. **Compile** with `Ctrl+Shift+B` (VS Code) or run `pawncc` manually.
3. **Verify** `NewCityRP.amx` is regenerated without errors.
4. **Restart** the server to load the compiled bytecode.
5. **Connect** in-game and test the changes.
6. **Check** `logs/errors.log` and `server_log.txt` for any runtime issues.

### Common Workflow Commands

| Action | Windows Command | Linux Command |
|--------|----------------|---------------|
| Compile gamemode | `pawno\pawncc.exe gamemodes\NewCityRP.pwn --% -Dgamemodes -;+ -(+ -d3` | `./pawno/pawncc gamemodes/NewCityRP.pwn -Dgamemodes -;+ -(+ -d3` |
| Start server | `samp-server.exe` | `./samp-server` |

---

## Security & Secrets

The following sensitive values are present in the repository and **must be protected**:

| File | Secret | Recommendation |
|------|--------|----------------|
| `server.cfg` | `rcon_password [REDACTED] | Change to a strong password |
| `server.cfg` | `discord_bot_token [REDACTED] | Do not expose publicly; rotate if leaked |

**Never** commit `server.cfg` with real secrets to a public repository. Use `.gitignore` or environment-specific configuration files.

---

## Troubleshooting

| Issue | Likely Cause | Fix |
|-------|-------------|-----|
| Compile errors | Missing `.inc` files or syntax errors | Verify all includes exist in `pawno/include/` and `gamemodes/module/`; check Pawn syntax |
| Server won't start | Wrong plugin architecture (`.dll` vs `.so`) | Use `.dll` on Windows, `.so` on Linux; verify `plugins/` list matches files present |
| Can't connect in-game | Server not running or port blocked | Confirm `samp-server` is running; ensure UDP port 7777 is open |
| Database connection fails | MySQL not running or wrong credentials | Check `gamemodes/module/Server/mysql.inc` and confirm MySQL/MariaDB is accessible |
| Crashes at runtime | Pawn script error or plugin incompatibility | Check `logs/errors.log`; crashdetect is enabled to generate crash reports |
| Discord bot not connecting | Invalid or expired bot token | Verify `discord_bot_token` in `server.cfg` |

---

## License

Copyright (c) 2023, by **CODROID DEVELOPERS**  
Owners & Developers: RJRYT, BO$$, LOKO  
All rights reserved.

This script is proprietary. Redistribution or modification without permission is prohibited.

---

## Version History

See [`CHANGELOG.md`](CHANGELOG.md) for the complete changelog from V6.04.1 through V6.06.1.

Major recent changes:
- **V6.06.1** — Updated intro songs, music database updated, removed inventory from ALT (use `/inv`), paycheck tax & interest logic updated, meatchop job major bug fix
- **V6.06.0** — Updated newbie spawnpoint to LV, mappings optimized
- **V6.05.9** — Added dynamic repair points, added new mappings
- **V6.05.8** — Updated meatchop cash from white to black, voice pushtalk button changed from "Z" to "B"
- **V6.05.7** — Portable radio removed (for update radio)
- **V6.05.6** — Car robbery added, more ATM mappings in all city, removed Christmas mappings
- **V6.05.5** — Public locker slot limited, inventory/trunk/locker updated with limit and weight, inventory logs added, fuel job rate bug fixed
- **V6.05.4** — Public locker completed, slot updated to unlimited
- **V6.05.3** — Xmas map added, bottom bar hide added, safezone added, foodcourt mapping added, glass bridge mapping, ATM mapping, couple corner mapping
- **V6.05.2** — Employment system removed, new anticheat added, emotes dialog added, new mapping (muthuk & mech), cuff updated
- **V6.05.1** — Pawn compiler updated to v3.10.10, FCNPC updated to v2.0.8, textdraw-streamer updated to v2.0.3
- **V6.04.5** — Weapon system updated v2, biz robbery changes, warchat added, turfwar updated, map integrated to main pwn
- **V6.04.4** — Help menu rewritten, private garages, textdraw streamer upgraded, business products limited, bar items in inventory, auto vehicle respawn/despawn
- **V6.04.3** — New fully customizable phone, engine start/stop (key N), songs system, music player fixes
- **V6.04.2** — /fstash & /locker, /addgangveh & /addfactionveh, faction vehicle parking (/fpark)
- **V6.04.1** — Smoking system v2, Discord connector toggle, script mode toggle, dynamic ATM, server stock system v2, commands added

---

*Generated for New City Roleplay (NCRP) — SA-MP Roleplay Server (live branch)*
