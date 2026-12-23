+++
title = "NanoOS"
template = "index.html"

[extra]
lead = "An Arch-based Linux that's tuned the day you install it: NanoOS kernels built for your CPU, every game launcher in one library, signed updates and Secure Boot that just work."

[[extra.features]]
title = "Tuned for your hardware"
text = "The installer picks the NanoOS kernel that fits your CPU, with a znver build for Ryzen 7000 and 9000, and sets up NVIDIA or AMD drivers for you."
link = "/wiki/kernels/"

[[extra.features]]
title = "Gaming, ready to go"
text = "Steam, Proton, Gamescope and Game Mode come installed. Game Mode puts Steam, Heroic, Lutris and the rest into one library."
link = "/wiki/game-mode/"

[[extra.features]]
title = "Safe by default"
text = "Packages from NanoRepo are signed, Secure Boot works through a signed shim, and your disk can be encrypted with one switch in the installer."
link = "/wiki/secure-boot/"

[[extra.gallery]]
file = "game-mode-library"
caption = "Game Mode: every game from every launcher in one library"

[[extra.gallery]]
file = "control-center"
caption = "Control Center: your system at a glance"

[[extra.gallery]]
file = "welcome"
caption = "Welcome: first steps after install"

[[extra.gallery]]
file = "kernel-manager"
caption = "Kernel Manager: install and switch kernels"

# An edition with `release` is downloadable (static/releases/<release>.json);
# without it, it shows "Coming soon". `rc = true`: release candidate badge.
[[extra.editions]]
id = "gaming"
name = "NanoOS Gaming"
main = true
release = "latest"
text = "The full desktop for playing and everyday use."
points = ["KDE Plasma by default, 7 other desktops", "Steam, Proton, Gamescope, Game Mode", "NanoOS kernels and the NanoOS apps"]

[[extra.editions]]
id = "basic"
name = "NanoOS Basic"
release = "basic"
text = "A clean desktop without the gaming stack, for work and older machines."
points = ["Same base and signed updates", "Its own NanoOS Fluffy kernel", "Lighter install"]

[[extra.editions]]
id = "handheld"
name = "NanoOS Handheld"
release = "handheld"
rc = true
text = "For gaming handhelds: starts straight into Steam Gaming Mode, with the desktop one tap away."
points = ["ROG Ally, Legion Go, Steam Deck, MSI Claw and more", "Kernels built for handheld CPUs", "Snapshot before every update, one-click rollback"]
+++
