+++
title = "System requirements"
description = "What your PC needs to run NanoOS."
weight = 10
[extra]
category = "Getting started"
short = "Requirements"
applies = ["Gaming", "Basic", "Handheld"]
+++

| | Minimum | Recommended |
|---|---|---|
| CPU | Any 64-bit CPU (x86_64) | 4 cores or more; Ryzen 7000/9000 get the tuned zen kernel |
| Memory | 2 GB | 8 GB |
| Disk | 40 GB | 100 GB or more on an SSD |
| Firmware | UEFI or BIOS | UEFI, Secure Boot on or off |
| Graphics | Any graphics card | NVIDIA GTX 16 / RTX 20 series or newer, AMD RDNA, Intel Arc or Xe |

{% <note kind="warning" title="2 GB from the next ISO"> %}
The installer on the current ISOs (2026-12-22) still asks for 4 GB. With 2 or 3 GB, wait for the next ISO.
{% </note> %}

## Graphics

There's no minimum: NanoOS starts on any graphics card that Linux supports.

- **NVIDIA GTX 16, RTX 20 and newer** get NVIDIA's own driver, set up by the installer.
- **Older NVIDIA cards** (GTX 10 series and older, like the GTX 900 and 800 series) use the built-in open-source driver. The desktop and videos work fine, but games run slowly.
- **AMD and Intel** cards use the drivers built into Linux, so there's nothing to install.

## 32-bit

NanoOS runs 32-bit games and apps: Steam, Wine, Proton and older Windows games all work. The computer itself needs a 64-bit CPU, which every PC made since about 2008 has.

## Internet

The installer downloads the newest packages, so you need a network connection while installing. Wired works without setup; for Wi-Fi, connect from the network icon on the live desktop first.
