+++
title = "Kernels"
description = "Which NanoOS kernel to use."
weight = 100
[extra]
category = "Hardware"
applies = ["Gaming", "Basic"]
+++

| Kernel | For | Notes |
|---|---|---|
| `linux-nanoos-gaming` | Every x86_64 PC | The default. Tuned for low latency in games. |
| `linux-nanoos-gaming-zen` | AMD Ryzen 7000 and 9000 (Zen 4 and 5) | Built for your CPU; a little faster. Doesn't boot on older CPUs. |
| `linux`, `linux-lts` | Fallback | Arch's own kernels. |

The installer picks the right one for you. Change it later with [Kernel Manager](/wiki/kernel-manager/).

NanoOS kernels are signed for [Secure Boot](/wiki/secure-boot/), so they boot with it on.
