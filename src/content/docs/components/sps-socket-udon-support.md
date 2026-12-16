---
title: "SPS Socket Udon Support"
description: "Read the nearest plug’s measurements from a world socket."
---

SPS Socket Udon Support gives a world script measurements for the nearest plug. It can report both the plug’s overall radius and its radius at the opening, which is useful for animating the socket.

In a [world project](../../worlds/#sps-for-worlds), the support behaviour shares a GameObject with [SPS Socket](../sps-socket/). UdonSharp scripts read the measurements through a reference to that behaviour.

## Measurements

`_GetPlugLength()` and `_GetPlugRadius()` return the nearest plug’s overall dimensions in meters. `_GetPlugEntryRadius()` gives the radius at the entrance. On a tapered mesh this can change as the plug moves through the opening.

`_GetProximity()` returns a distance in meters. For an SPS3 plug, zero is the tip, negative values mean insertion, and positive values mean a gap. Legacy measurements are estimates. With no plug detected, the size methods return zero and `_GetProximity()` returns positive infinity.

## Example {#examples}

### Drive a 10 cm opening

Assign the support behaviour to `socket`. If the Animator’s `Open` parameter runs from 0 to 1, convert the radius to a diameter before comparing it with the width of the opening.

```csharp
float diameter = 2f * socket._GetPlugEntryRadius();
float amount = Mathf.Clamp01(diameter / 0.1f);
animator.SetFloat("Open", amount);
```

A radius of 2.5 cm opens it halfway. A radius of 5 cm or more opens it fully.
