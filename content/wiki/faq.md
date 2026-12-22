+++
title = "FAQ"
description = "Common questions about NanoOS."
weight = 40
[extra]
category = "Getting started"
applies = ["Gaming", "Basic", "Handheld"]
+++

## Is NanoOS free?

Yes. NanoOS is free to download and use.

## Is it Arch?

NanoOS is built on Arch Linux and uses the same packages and `pacman`, plus NanoRepo for NanoOS's own packages. Arch guides mostly apply. NanoOS is not affiliated with Arch Linux.

## Can I use the AUR?

Yes. NanoOS doesn't block anything Arch can do. Use an AUR helper of your choice.

## Do anti-cheat games work?

Games whose anti-cheat supports Linux and Proton work. Some kernel-level anti-cheats don't run on Linux at all. [nanoos-eac](/wiki/nanoos-eac/) checks and fixes the system settings that some anti-cheats look at.

## Can I install it next to Windows?

Yes. Pick **Install alongside** in the installer. Windows shows up in the boot menu. If it doesn't, see [GRUB doesn't start the right system](/wiki/fix-grub-default/).

## Where do I get help?

Open an issue on [GitHub](https://github.com/falconediz911-stack). Attach the output of `journalctl -b -p err` if something fails.
