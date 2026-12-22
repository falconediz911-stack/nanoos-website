+++
title = "Secure Boot"
description = "Install and boot NanoOS with Secure Boot on."
weight = 120
[extra]
category = "Hardware"
applies = ["Gaming", "Basic", "Handheld"]
+++

NanoOS boots with Secure Boot on. It uses a signed **shim** that your PC already trusts, and the NanoOS boot loader and kernels are signed with the NanoOS key.

## First boot: enroll the NanoOS key

The first time you boot an installed NanoOS with Secure Boot on, a blue **MOK management** screen appears:

1. Choose **Enroll MOK**, then **Continue**.
2. Choose **Yes** to enroll the key.
3. Type the password `nanoos` and press <kbd>Enter</kbd>.
4. Choose **Reboot**.

You only do this once.

{% <note kind="warning" title="Missed the screen?"> %}
If you skipped it, NanoOS won't start with Secure Boot on. See [Secure Boot errors](/wiki/fix-secure-boot/).
{% </note> %}

## Check Secure Boot

```bash
mokutil --sb-state
```
