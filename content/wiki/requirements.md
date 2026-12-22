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
| CPU | 64-bit (x86_64) | 4 cores or more; Ryzen 7000/9000 get the tuned zen kernel |
| Memory | 4 GB | 16 GB for gaming |
| Disk | 40 GB | 100 GB or more on an SSD |
| Firmware | UEFI or BIOS | UEFI, Secure Boot on or off |
| Graphics | Any GPU with a Linux driver | NVIDIA RTX 20 series or newer, AMD RDNA, Intel Arc or Xe |

{% <note title="NVIDIA GTX 10 series and older"> %}
NanoOS uses NVIDIA's open kernel driver, which needs an RTX 20 series (Turing) card or newer. Older cards still boot with the built-in nouveau driver, but games run slowly.
{% </note> %}

## Internet

The installer downloads the newest packages, so you need a network connection while installing. Wired works without setup; for Wi-Fi, connect from the network icon on the live desktop first.
