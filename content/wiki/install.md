+++
title = "Install NanoOS"
description = "Download the ISO, write it to a USB stick and install."
weight = 20
[extra]
category = "Getting started"
short = "Install guide"
applies = ["Gaming", "Basic", "Handheld"]
+++

## Download the ISO

Get the newest ISO for your edition from the [download section](/#download). They're between 2.4 and 3.5 GB.

## Check the download

Compare the file's checksum with the SHA-256 shown next to the download button. On Linux:

```bash
sha256sum nanoos-gaming-*.iso
```

On Windows, in PowerShell:

```powershell
Get-FileHash .\nanoos-gaming-*.iso -Algorithm SHA256
```

If the two don't match, download the file again.

## Write it to a USB stick

Any of these work. Writing the ISO **erases everything on the stick**.

- **Ventoy**: install it on the stick once, then copy the ISO onto it like a normal file.
- **Rufus** (Windows): pick the ISO and choose **DD image mode** when asked.
- **balenaEtcher** (Windows, macOS, Linux): pick the ISO, pick the stick, flash.
- **dd** (Linux), where `/dev/sdX` is your stick, not your disk:

```bash
sudo dd if=nanoos-gaming-2026.12.22-x86_64.iso of=/dev/sdX bs=4M status=progress oflag=sync
```

## Boot from the USB stick

Restart and open your PC's boot menu (usually <kbd>F12</kbd>, <kbd>F11</kbd>, <kbd>F8</kbd> or <kbd>Esc</kbd> right after power on). Pick the USB stick. If you use Secure Boot, read [Secure Boot](/wiki/secure-boot/) first; it takes one extra step on first boot.

## Run the installer

Open **Install NanoOS** on the live desktop. It asks for:

1. Language, time zone and keyboard layout.
2. The disk. **Erase disk** is the simplest; you can also install next to another system or pick partitions yourself.
3. Encryption (optional): your disk is locked with a passphrase you type at every boot.
4. Desktop and theme. KDE Plasma and the Glacier theme are the defaults.
5. Extra software, your name, user name and password.

Then click **Install**. It takes 10 to 30 minutes depending on your internet speed. When it's done, restart and remove the USB stick.

{% <note kind="warning" title="Back up first"> %}
Erasing a disk can't be undone. Copy anything you want to keep before you start.
{% </note> %}

Next: [First steps](/wiki/first-steps/).
