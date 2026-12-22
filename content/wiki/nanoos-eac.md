+++
title = "nanoos-eac"
description = "Check and fix the settings some anti-cheat systems look at."
weight = 130
[extra]
category = "Tools"
applies = ["Gaming", "Handheld"]
+++

Some anti-cheat systems refuse to run when certain kernel features are on, or when the system looks tampered with. `nanoos-eac` checks these settings and can change them for you.

## What it checks

- Secure Boot
- TPM
- IOMMU
- Kernel lockdown
- kexec
- BPF LSM

## Use it

Check without changing anything:

```bash
nanoos-eac --check
```

Check and fix, asking before each change:

```bash
sudo nanoos-eac
```

Fix everything without asking:

```bash
sudo nanoos-eac --yes
```

Undo every change it made:

```bash
sudo nanoos-eac --undo
```

Most fixes need a reboot.

{% <note title="It can't make every game work"> %}
`nanoos-eac` sets up the system. Whether a game runs on Linux at all is up to its developer.
{% </note> %}
