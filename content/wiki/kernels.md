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
| `nanoos-gaming` | Every x86_64 PC | The default. Tuned for low latency in games. |
| `nanoos-gaming-zen5` | AMD Ryzen 9000 (Zen 5) | Built for your CPU. Doesn't boot on older CPUs. |
| `nanoos-gaming-zen` | AMD Ryzen 7000 (Zen 4) | Built for your CPU. Doesn't boot on older CPUs. |
| `nanoos-gaming-v4` | Intel CPUs with AVX-512 | Built for x86-64-v4. |
| `linux`, `linux-lts` | Fallback | Arch's own kernels. |

The installer picks the right one for you, and [nanochwd](/wiki/nanochwd/) tells you which one fits your CPU. Change it later with [Kernel Manager](/wiki/kernel-manager/).

NanoOS kernels are signed for [Secure Boot](/wiki/secure-boot/), so they boot with it on.
