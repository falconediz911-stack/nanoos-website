+++
title = "Secure Boot errors"
description = "NanoOS won't start with Secure Boot on."
weight = 210
[extra]
category = "Fixes"
short = "Secure Boot errors"
applies = ["Gaming", "Basic", "Handheld"]
+++

## "Verification failed" or a red security screen

The NanoOS key isn't enrolled yet. Turn Secure Boot off in your firmware settings, boot NanoOS, then run:

```bash
sudo mokutil --import /usr/local/share/nanoos-secureboot/NanoOS-Secure-Boot-Key.cer
```

Set a password (for example `nanoos`), turn Secure Boot back on and restart. The blue MOK screen appears; enroll the key as shown in [Secure Boot](/wiki/secure-boot/).

## It worked before an update

Run [nanoos-chroot](/wiki/nanoos-chroot/) from the live USB and run the **secure-boot** fix (`sudo nanoos-chroot --fix secure-boot`). This puts the signed files back on the EFI partition.
