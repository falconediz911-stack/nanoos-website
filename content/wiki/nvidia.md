+++
title = "NVIDIA"
description = "NVIDIA drivers on NanoOS."
weight = 110
[extra]
category = "Hardware"
applies = ["Gaming", "Basic", "Handheld"]
+++

The installer sets up NVIDIA's open driver (`nvidia-open-dkms`) when it finds a GTX 16, RTX 20 series or newer card. Older cards use the open-source driver (see [System requirements](/wiki/requirements/#graphics)).

## Check that it's working

```bash
nvidia-smi
```

If that prints your card, you're set. If the command isn't found or shows an error, the driver isn't loaded.

## Laptops with two GPUs

Games run on the NVIDIA card when started with:

```bash
prime-run %command%
```

Use it in Steam's launch options or before any command.

## Black screen after an update

See [Black screen after an NVIDIA update](/wiki/fix-nvidia-black-screen/).
