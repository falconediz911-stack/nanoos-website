+++
title = "nanopaste"
description = "Share a log when you ask for help, with private data hidden."
weight = 138
[extra]
category = "Tools"
applies = ["Gaming", "Basic", "Handheld"]
+++

{% <note kind="warning" title="The pastebin isn't online yet"> %}
You can install `nano-pastebin` and clean logs with `nanopaste --print`, but uploading only works once the NanoOS pastebin server is online.
{% </note> %}

When you ask for help, people need your logs. `nanopaste` uploads them and gives you a link.

```bash
journalctl -b | nanopaste
nanopaste ~/.local/share/Steam/logs/stderr.txt
nanopaste --system
```

`--system` makes a NanoOS report: your system and kernel, hardware and drivers ([nanochwd](/wiki/nanochwd/)), errors since boot, the last package changes and failed services.

## Private data is hidden first

Before anything is uploaded, `nanopaste` replaces your user name, computer name, e-mail addresses, public IP and MAC addresses and secret tokens (GitHub, GitLab, AWS, API keys) with `[hidden]`, `[email]`, `[ip]` and so on. It tells you what it hid and asks before uploading.

To see exactly what would be sent:

```bash
journalctl -b | nanopaste --print
```

## The pastebin

- Text only, up to 1 MiB
- Every paste is deleted after 7 days
- No accounts, no ads, no scripts
- Anyone with the link can read it, so share it only where you ask for help

After uploading, `nanopaste` prints a command that deletes the paste right away.
