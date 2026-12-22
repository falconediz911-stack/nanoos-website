+++
title = "rate-mirrors-nano"
description = "Find the fastest package mirrors near you."
weight = 136
[extra]
category = "Tools"
applies = ["Gaming", "Basic", "Handheld"]
+++

Install it with `sudo pacman -S rate-mirrors-nano`.

Slow or out-of-date mirrors make updates crawl or fail. `rate-mirrors-nano` tests the mirrors **near you** and keeps the fastest.

```bash
rate-mirrors-nano
```

It shows the fastest ten with their speed, latency and distance. To use them:

```bash
sudo rate-mirrors-nano --save
```

Your old list is kept next to it as `mirrorlist.bak-<date>`.

## How it finds "near you"

From your time zone, on your own computer. It doesn't look up your IP address or send anything anywhere except the small test downloads. Then it:

1. Takes the mirrors that are online and fully synced (at most 12 hours behind).
2. Picks the ones nearest to you, plus the five best-rated anywhere.
3. Downloads 2 MB from 40 of them at once, about 15 seconds in total.

If your time zone is wrong (on a VPN, for example), pass your country: `--country DE`.

## Options

| Option | What it does |
|---|---|
| `--top N` | Keep N mirrors (default 10) |
| `--test N` | Test N mirrors (default 40) |
| `--country CODE` | Where you are, e.g. `TR`, `DE`, `US` |
| `--http` | Allow plain http mirrors (default: https only) |
| `--distro manjaro` | Rank Manjaro mirrors (`--branch testing` for other branches) |
| `--file PATH` | Rank the Server lines of any mirrorlist |
| `--stdout` | Print the new mirrorlist instead of the table |
