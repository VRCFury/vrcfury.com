---
title: "SPS Touch Zone"
description: "Send touch intensity to OscGoesBrrr from a custom region."
---

An SPS Touch Zone is a region on the avatar that sends touch intensity to [OscGoesBrrr](../../sps/haptics/). A touch near the edge produces a weaker signal than one near the center.

Hands, fingers, feet, SPS plugs, [Touch Senders](../touch-sender/) and other players’ heads can trigger the zone.

## Shape and position

The zone follows the bone or object it’s attached to. **ID sent to OGB** identifies the zone in OscGoesBrrr.

**Radius** is half the width. A **Height** of zero gives a sphere. For a capsule, height includes both rounded ends.

## Example {#examples}

### Detect a touch on the shoulder

1. Create an empty object under the shoulder bone. Place it where you want the strongest response.
2. Add SPS Touch Zone and enter `Shoulder` under **ID sent to OGB**.
3. For a capsule 10 cm wide and 16 cm long at unit scale, enter `0.05` for **Radius** and `0.16` for **Height**. Check the outline in the Scene view.

[![Shoulder touch zone with a capsule covering the shoulder](/img/components/sps-touch-zone.png)](/img/components/sps-touch-zone.png)
