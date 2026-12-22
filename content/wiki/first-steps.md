+++
title = "First steps"
description = "What to do after your first boot."
weight = 30
[extra]
category = "Getting started"
applies = ["Gaming", "Basic", "Handheld"]
+++

When you log in for the first time, **NanoOS Welcome** opens. It's the quickest way through these steps.

## Update

Install updates right away; the ISO may be a few weeks old.

```bash
sudo pacman -Syu
```

See [Updates](/wiki/updates/) for more.

## Check your drivers

Open **Control Center**. The overview shows your CPU, graphics card and the driver in use. On NVIDIA, it should say `nvidia`; if it says `nouveau`, see [NVIDIA](/wiki/nvidia/).

## Sign in to your game launchers

Open **Game Mode**, then sign in to Steam, Heroic or Lutris. Games you install there show up in the Game Mode library on their own.

## Pick a look

Welcome lets you switch between the NanoOS themes. More in [Themes](/wiki/themes/).
