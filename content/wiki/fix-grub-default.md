+++
title = "GRUB doesn't start the right system"
description = "Windows is missing from the menu, or the wrong entry starts."
weight = 220
[extra]
category = "Fixes"
short = "GRUB default"
applies = ["Gaming", "Basic", "Handheld"]
+++

## Windows is missing

```bash
sudo pacman -S --needed os-prober
echo 'GRUB_DISABLE_OS_PROBER=false' | sudo tee -a /etc/default/grub
sudo grub-mkconfig -o /boot/grub/grub.cfg
```

## Make GRUB remember your last choice

In `/etc/default/grub` set:

```bash
GRUB_DEFAULT=saved
GRUB_SAVEDEFAULT=true
```

Then run `sudo grub-mkconfig -o /boot/grub/grub.cfg`.

## The PC skips GRUB and starts Windows

Open your firmware's boot order and move **NanoOS** to the top.
