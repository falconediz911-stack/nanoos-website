+++
title = "Introducing NanoOS 2.0"
date = 2026-12-22
description = "Rust apps, a repair tool, a new website and wiki, and what's next for Basic and Handheld."
+++

NanoOS 2.0 is the biggest update since the project started. Here's what changed.

## The NanoOS apps are now Rust

Welcome, Control Center, Kernel Manager and Game Mode were rewritten from Python to Rust. They look the same, but they open almost instantly and use a fraction of the memory. You get them with a normal update.

## nanoos-chroot: fix a system that won't boot

Boot the live USB and run `nanoos-chroot`. It finds your NanoOS install, unlocks it if it's encrypted, mounts everything and gives you a shell inside it. It can also roll back to a Btrfs snapshot or run a fix for the usual problems, like a broken boot loader or a black screen after an NVIDIA update. See [the wiki page](/wiki/nanoos-chroot/).

## A new website, with a wiki

The old one-page site is gone. Guides now live in the [wiki](/wiki/), where you can search them, and each page shows which editions it applies to.

## What's next

NanoOS Basic and NanoOS Handheld come out once their last fixes are in. After that: a terminal installer, hardware detection and a few more tools. The [roadmap](/roadmap/) has the full list.
