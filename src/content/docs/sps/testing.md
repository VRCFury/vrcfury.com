---
title: Testing and troubleshooting
---

* Install Gesture Manager or Av3Emulator
* Add a test socket or plug to the scene if needed
* Enter play mode
* Turn on the avatar socket in the SPS menu
* Move the plug and socket around to test

Depth and radius animations can be tested in both emulators. Enable Scene lighting when testing legacy light-based interactions. SPS3-to-SPS3 interactions do not need it.

## Troubleshooting

### Plug works in the editor, but not in game

Ensure `Avatar Self Interact` is enabled in VRChat to use your own plugs and sockets.

<img src="/img/sps/self-interact.png" alt="Avatar Self Interact" width="300" />

For other players, check that interactions are allowed between you. You should see a yellow hand on their name card when your menu is open.

### Plug does not target a socket

Check that the socket is enabled, deformation is enabled, and the two components share a channel. For older systems, check both the relevant compatibility checkbox in SPS Options and Legacy Mode where required. Review the [cross-version limitations](../compatibility/#cross-version-limitations).

### Deformation works, but an animation or haptic effect does not

Check the animation range, units, Self/Others and Hole/Ring filters, and whether the effect requires one of the optional legacy animation compatibility settings. Legacy plug size estimates are less accurate, and very old plugs may not provide a usable radius.

For older DPS/TPS content, ask its owner to [upgrade it to SPS3](../upgrade/). Keep OGB up to date when testing haptics.

### Legacy compatibility stops working near many other sockets

Unity can discard legacy lights when too many are nearby. This limitation affects light-based compatibility. SPS3-to-SPS3 deformation does not depend on lights.

### Other question?

[Get help on Discord](https://vrcfury.com/discord)
