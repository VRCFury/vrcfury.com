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

Check that the socket is enabled, deformation is enabled, and the two components [share a channel](../channels/). If your own plug works with other avatars, check the [hip exclusion setting](../channels/#automatic-socket-channels). It also covers the upper legs, spine and chest.

For older systems, check [compatibility settings](../compatibility/) and Legacy Mode. Review the [cross-version limitations](../compatibility/#cross-version-limitations).

### Deformation works, but an animation or haptic effect does not

Check the [animation range and units](../animations/) and whether **Allow Self** or **Allow Others** is enabled for the person testing it. A guided path with any collapsed section counts as a hole for the plug’s **Allow Hole** filter. For entry radius, compare your full-weight setting with the plug’s radius, half its width. Older plugs may only supply an estimate.

For haptics, check **Tools → VRCFury → Settings → Enable SPS Haptics** as well as the [OGB options](../haptics/) on the component.

For older DPS/TPS content, ask its owner to [upgrade it to SPS3](../upgrade/). Keep OGB up to date when testing haptics.

### Legacy compatibility stops working near many other sockets

Unity can discard legacy lights when too many are nearby. This limitation affects light-based compatibility. SPS3-to-SPS3 deformation does not depend on lights.

### Other question?

[Get help on Discord](https://vrcfury.com/discord)
