+++
title = "nanopkg"
description = "See versions and sizes before pacman changes anything."
weight = 137
[extra]
category = "Tools"
applies = ["Gaming", "Basic", "Handheld"]
+++

Install it with `sudo pacman -S pkg-manage-util-nano`.

`nanopkg` (full name `pkg-manage-util-nano`) shows what an update, install or removal will do (every package's version, download size and disk space) before anything changes.

```bash
nanopkg
```

lists your pending updates: old → new version, download size and how much the disk use changes. It checks without root and doesn't touch your package databases.

| Command | What it shows, then does |
|---|---|
| `nanopkg upgrade` | Updates, then `pacman -Syu` |
| `nanopkg install firefox steam` | Everything that gets installed, dependencies included |
| `nanopkg install ./foo.pkg.tar.zst` | A package file |
| `nanopkg remove gimp` | What gets removed (with dependencies nothing else needs) and the space freed |
| `nanopkg build` | Runs `makepkg` in the current folder, shows the packages built, offers to install them |

It asks before every change and runs `sudo pacman` only after you say yes. Add `--dry-run` to only look, or `--yes` to skip the question.
