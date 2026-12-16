---
title: "Touch Sender"
description: "Let a prop trigger touch zones without using a finger collider."
---

Touch Sender lets a prop trigger haptics by touching an SPS Touch Zone. It behaves like a finger contact without using one of the avatar’s finger collider slots.

The sender follows the part of the prop it’s attached to. **Radius** and **Height** define a sphere or capsule that sends the `Finger` tag.

An [SPS Touch Zone](../sps-touch-zone/) responds to that tag. A [Global Collider](../global-collider/) can already trigger the same zone, so a prop rarely needs both in the same spot.

## Example {#examples}

### Fit the tip of a wand

Place Touch Sender at the center of the part that should register a touch. Match **Radius** to half the width of the tip.

For a round tip, leave **Height** at zero. For an elongated tip, measure the full length including both rounded ends. This example fits a 10 × 16 cm tip at unit scale.

[![A capsule with Radius 0.05 and Height 0.16](/img/components/touch-sender.png)](/img/components/touch-sender.png)
