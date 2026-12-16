---
title: "SPS Socket"
description: "Place a target or guide an SPS plug along a path."
---

An SPS Socket gives an [SPS Plug](../sps-plug/) a target and a direction to follow. The socket’s mode determines whether the mesh passes through the opening or narrows to the center. A guided path can steer it through several points.

The socket follows its parent bone. Its position marks the entrance and its arrow points inward along the path.

## Choose a direction

* **Ring** allows the plug to pass through from either side.
* **One-Way Ring** only accepts a plug traveling in the arrow’s direction.
* **Hole** collapses the plug toward the centerline.

**Add Guided Path Node** extends the path by up to four transforms after the entrance. [Guided paths](../../sps/socket/#radius-offset-and-guided-paths) have separate controls for collapse along the path and at the exit.

The [menu toggle](../../sps/socket/#menu-toggle) lets the wearer activate the socket. [SPS Options](../sps-options/) controls automatic selection. For a blendshape or clip tied to distance or thickness, see [Depth and Plug Entry Radius Animations](../../sps/animations/).

## Example {#examples}

### Guide a plug through a hand

1. Choose **Tools → VRCFury → SPS → Create Socket**. Parent the socket to the hand bone and place it at the entrance to the grip.
2. Point the arrow through the hand. Select **Ring** so the [plug](../sps-plug/) can pass through from either side.
3. Enable **Radius Offset** to account for thickness. Try two different sizes and check the grip from the side.

[![Ring with Radius Offset enabled](/img/components/sps-socket.png)](/img/components/sps-socket.png)
