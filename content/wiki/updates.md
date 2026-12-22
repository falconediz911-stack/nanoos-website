+++
title = "Updates"
description = "Keep NanoOS up to date safely."
weight = 90
[extra]
category = "Using NanoOS"
applies = ["Gaming", "Basic", "Handheld"]
+++

NanoOS updates like Arch: everything at once, whenever you want.

```bash
sudo pacman -Syu
```

NanoOS's own packages come from **NanoRepo**, and every package there is signed. The key's fingerprint is:

```
D35A 46A7 7EDB FD4F 069B  71AC B329 E36F 597C D358
```

You can [download the public key](/security/nanoos-repo-signing-2026-12.asc).

## Snapshots

If you installed on Btrfs, take a snapshot before a big update. If the update goes wrong, roll back with [nanoos-chroot](/wiki/nanoos-chroot/) from the live USB.

## If an update fails with a key error

```bash
sudo pacman -Sy archlinux-keyring nanoos-repo-meta && sudo pacman -Su
```
