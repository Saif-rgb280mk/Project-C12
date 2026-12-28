# Rainbow Obby (Roblox game)

A complete Roblox obby, ready to open in Roblox Studio.

- 10 rainbow stages, each with a numbered checkpoint
- Obstacles: easy jumps, zig-zag, small blocks, lava strips, vanishing floors, a truss climb, narrow beams, a spinning lava bar, and long jumps
- 10 spinning coins, a lava floor (fall = back to your checkpoint) and a gold trophy at the finish
- Leaderboard with **Stage**, **Coins** and **Wins**
- Saves progress, so players come back to the same checkpoint
- "Stage 3 / 10" bar at the top and "Checkpoint!" / "YOU WIN!" messages

The whole course is built by code when the game starts. In Studio you only see it after pressing **Play**.

## Open it (5 minutes)

1. Download `RainbowObby.rbxlx`.
2. Open **Roblox Studio** and sign in.
3. **File → Open from File…** and pick `RainbowObby.rbxlx`.
4. Press **Play** (F5). You spawn on the white start pad. Play through it!
5. Press **Stop** when done.

## Publish it

1. **File → Publish to Roblox**, give it a name (e.g. "Rainbow Obby") and a description.
2. Go to **Home → Game Settings → Security** and turn on **Enable Studio Access to API Services** (needed for saving in Studio tests).
3. On create.roblox.com, set the game to **Public**. Roblox may ask for age/ID checks first, so get a parent to help.

## If the file won't open (backup way)

1. In Studio, make a new **Baseplate** place and delete the **Baseplate** part.
2. In **ServerScriptService**, add a **Script** named `ObbyServer`, and paste everything from `src/ObbyServer.server.lua`.
3. In **StarterPlayer → StarterPlayerScripts**, add a **LocalScript** named `ObbyClient`, and paste everything from `src/ObbyClient.client.lua`.
4. Press **Play**.

## Easy changes

At the top of `ObbyServer`, under `SETTINGS`:

| Setting | What it does |
|---|---|
| `GAME_NAME` | The big title over the start pad |
| `RESPAWN_TIME` | Seconds before you come back after dying |
| `COIN_RESPAWN` | Seconds before a coin comes back |
| `VANISH_DELAY` / `VANISH_BACK` | How fast vanishing floors disappear and return |
| `SPIN_SPEED` | Speed of the spinning lava bar |

`COLORS` holds the colour of each stage, and `buildLayout()` describes every platform. Each `path(...)` line is one platform: `path(kind, width, height, depth, gap, rise, sideOffset, stage)`. Keep gaps at 5 or less and rises at 2 or less so jumps stay possible.

## Tested

- Both scripts compile.
- Every jump in the layout was checked against Roblox's default jump (it reaches about 8.7 studs; every gap is 5 or less).
- Gameplay was simulated in a fake Roblox environment: checkpoints, coins, lava, spinner, vanishing floors, winning, saving and the HUD.
- It has **not** been run inside real Roblox Studio. If anything looks off when you press Play, copy the red error from the Output window and send it to Claude.

`build_place.py` rebuilds `RainbowObby.rbxlx` after you change the scripts in `src/`.
