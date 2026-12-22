+++
title = "nanoos-chroot"
description = "Repair an installed NanoOS from the live USB."
weight = 140
[extra]
category = "Tools"
applies = ["Gaming", "Basic", "Handheld"]
+++

{% <note kind="warning" title="Not on the ISO yet"> %}
`nanoos-chroot` is finished but isn't on the current ISOs or in NanoRepo. It comes with the next ISO. Until then, use `arch-chroot` from the live USB.
{% </note> %}

When NanoOS won't boot, start the live USB and use `nanoos-chroot`. It finds your installed system, unlocks it if it's encrypted, mounts all of it and opens a shell inside it.

```bash
sudo nanoos-chroot
```

With no options it opens a menu. You can also go straight to a task:

| Command | What it does |
|---|---|
| `sudo nanoos-chroot --list` | Show the systems it found (doesn't unlock anything) |
| `sudo nanoos-chroot` | Menu: shell, snapshots, fixes |
| `sudo nanoos-chroot --fix list` | Show every one-word fix |
| `sudo nanoos-chroot --fix grub` | Run one fix directly |
| `sudo nanoos-chroot --logs` | Collect boot and package logs into one file to share |

## Snapshots

On Btrfs installs, the **Snapshots** menu lists your snapshots and can roll back to one. Your current system is kept, so you can roll forward again.

## Fixes

The **Fixes** menu has one-word fixes for the common problems:

| Fix | What it does |
|---|---|
| `grub` | Reinstall the boot loader and rebuild the boot menu |
| `initramfs` | Rebuild every kernel's initramfs |
| `update` | Finish an interrupted system update |
| `keys` | Refresh the NanoOS and Arch keyrings |
| `nvidia` | Reinstall the NVIDIA driver, rebuild DKMS and initramfs |
| `login` | Get out of a login loop or black screen at the login screen |
| `password` | Reset a user's password |
| `pacman` | Repair the package database and "file exists" conflicts |

`--fix list` shows the rest, like `secure-boot`, `fstab`, `mirrors` and `disk-full`.

Each fix tells you what it will change before it runs.
