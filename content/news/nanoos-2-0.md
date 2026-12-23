+++
title = "Introducing NanoOS 2.0"
date = 2026-12-22
description = "NanoOS Gaming 2.0 is out: Rust apps, new tools, a new website and wiki."
+++

NanoOS Gaming 2.0 is the biggest update since the project started. [Download it here](/#download). If you already run NanoOS Gaming, a normal update brings you the new apps and kernel.

## The NanoOS apps are now Rust

Welcome, Control Center, Kernel Manager and Game Mode were rewritten from Python to Rust. They look the same, but they open almost instantly and use a fraction of the memory. You get them with a normal update.

## New tools

Install any of these with `sudo pacman -S <name>`:

- [nanochwd](/wiki/nanochwd/): shows your hardware and installs the drivers it needs
- [rate-mirrors-nano](/wiki/rate-mirrors-nano/): finds the fastest package mirrors near you
- [nanopkg](/wiki/nanopkg/) (package `pkg-manage-util-nano`): shows versions and sizes before pacman changes anything

## Coming soon: nanoos-chroot

A repair tool for systems that won't boot. It isn't on the 2.0 ISO yet; it arrives with the next one. It finds your NanoOS install, unlocks it if it's encrypted, mounts everything and gives you a shell inside it. It can also roll back to a Btrfs snapshot or run a fix for the usual problems, like a broken boot loader or a black screen after an NVIDIA update. See [the wiki page](/wiki/nanoos-chroot/).

## A new website, with a wiki

The old one-page site is gone. Guides now live in the [wiki](/wiki/), where you can search them, and each page shows which editions it applies to.

## What's next

[NanoOS Basic 1.0](/news/nanoos-basic-1-0/) is out too, and so is a [NanoOS Handheld release candidate](/news/nanoos-handheld-1-0-rc/). After that: a terminal installer and nanoos-chroot on the live USB. The [roadmap](/roadmap/) has the full list.
