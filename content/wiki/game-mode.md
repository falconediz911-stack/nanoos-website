+++
title = "Game Mode"
description = "One library for every game launcher."
weight = 50
[extra]
category = "Using NanoOS"
applies = ["Gaming", "Handheld"]
+++

{{ <shot file="game-mode-library" caption="The Game Mode library" /> }}

Game Mode collects the games from every launcher you use into one library. Click a game to start it with its own launcher.

## Supported launchers

Steam, Heroic (Epic, GOG and Amazon), Lutris, Bottles and games you add yourself. New games show up the next time you open Game Mode.

## Performance mode

Games get more performance automatically while they run: NanoOS switches the CPU to its performance profile and can keep the GPU at full clocks, then turns everything back when you quit.

## Gamescope

To run a game in Gamescope (for fixed resolutions, FSR upscaling or frame limits), add this to the game's launch options in Steam:

```bash
gamescope -w 1920 -h 1080 -f -- %command%
```
