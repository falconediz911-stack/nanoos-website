+++
title = "Black screen after an NVIDIA update"
description = "Get your desktop back when NVIDIA leaves you with a black screen."
weight = 200
[extra]
category = "Fixes"
short = "NVIDIA black screen"
applies = ["Gaming", "Basic", "Handheld"]
+++

This usually happens when the kernel updated but the NVIDIA module wasn't rebuilt for it.

## Fix it from the system

Press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F3</kbd>, log in, and run:

```bash
sudo dkms autoinstall
sudo mkinitcpio -P
sudo reboot
```

## Fix it from the live USB

If you can't get a text login, boot the live USB and run [nanoos-chroot](/wiki/nanoos-chroot/). Pick **Fixes**, then **nvidia** (or run `sudo nanoos-chroot --fix nvidia`).

## Still black?

Boot another kernel from **Advanced options** in the boot menu, then update again with `sudo pacman -Syu`.
