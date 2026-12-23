+++
title = "NanoOS Handheld 1.0: release candidate"
date = 2026-12-23
description = "NanoOS for gaming handhelds is nearly ready. Try it and tell us what breaks."
+++

The first NanoOS Handheld is ready for testing. It's a **release candidate**: everything is in, but it hasn't been tested on enough devices yet. [Download it here](/#download-handheld).

{% <note kind="warning" title="Back up first"> %}
Back up anything you want to keep before installing, and keep a USB stick with your current system around in case something doesn't work on your device.
{% </note> %}

## What you get

- **Steam Gaming Mode** at startup, with the KDE Plasma desktop one tap away
- **Kernels built for handheld CPUs**: AMD Zen 4 and Zen 5 (ROG Ally, Legion Go, Ryzen Z2) and Intel (MSI Claw); the installer picks the right one
- **Controllers, gyro and back buttons** through Handheld Daemon
- **Power modes** with per-device TDP and a battery charge limit
- **A snapshot before every update**, with one-click rollback, also from the Steam library
- **Install next to Windows**, and a "Restart to Windows" button you can reach with the controller

## Devices

ROG Ally, Ally X and Xbox Ally, Legion Go, Go S and Go 2, Steam Deck, MSI Claw, Zotac Zone, and handhelds from GPD, OneXPlayer, AYANEO, AOKZOE and Ayn.

## Tell us what breaks

Open an issue on [GitHub](https://github.com/falconediz911-stack) with your device model and what happened. After installing, `nanoos-handheld-check` reports what works on your device (controller, touch, sensors, audio, Wi-Fi, power, Gaming Mode); paste its output in the issue.

Run a full update once after installing to get the newest NanoOS apps:

```bash
sudo pacman -Syu
```
