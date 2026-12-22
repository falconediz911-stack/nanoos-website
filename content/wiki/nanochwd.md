+++
title = "nanochwd"
description = "See your hardware and install the drivers it needs."
weight = 135
[extra]
category = "Tools"
applies = ["Gaming", "Basic", "Handheld"]
+++

Install it with `sudo pacman -S nanochwd`.

`nanochwd` looks at your CPU, graphics cards and devices, and tells you which drivers they need and which are missing. It uses the same rules as the NanoOS installer, so a fresh install and `nanochwd` always agree.

```bash
nanochwd
```

It shows:

- Your CPU, and which [NanoOS kernel](/wiki/kernels/) is built for it
- Every graphics card, and the driver it's using right now
- Wi-Fi, Bluetooth, laptop or desktop, virtual machine
- UEFI or BIOS, and whether Secure Boot is on
- Each driver the machine needs, with a ✓ if it's installed or a + if it's missing

## Install missing drivers

```bash
sudo nanochwd --install
```

It lists what it will install and asks first. Add `--yes` to skip the question.

## What it picks

| Hardware | Drivers |
|---|---|
| AMD or Intel CPU | CPU microcode |
| NVIDIA RTX 20 / GTX 16 or newer | NVIDIA open driver, plus headers for every installed kernel |
| Older NVIDIA cards | Stays on nouveau (NVIDIA's open driver doesn't support them) |
| AMD graphics | RADV Vulkan driver |
| Intel graphics | Intel Vulkan driver and video decoding |
| Laptop with Intel/AMD + NVIDIA | `prime-run` to start games on the NVIDIA card |
| Bluetooth | The Bluetooth stack |
| Virtual machine | Guest tools for QEMU, VirtualBox or VMware |

With 32-bit support (multilib) on, it adds the 32-bit versions that Steam and Proton need.

## For scripts

| Command | What it prints |
|---|---|
| `nanochwd --list` | One line per package: `installed` or `missing` |
| `nanochwd --json` | Everything as JSON |
| `sudo nanochwd --install --target /mnt` | Installs for a system mounted at `/mnt` (used by the installer and [nanoos-chroot](/wiki/nanoos-chroot/)) |
