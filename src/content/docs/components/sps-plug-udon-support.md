---
title: "SPS Plug Udon Support"
description: "Read a world plug’s size and distance to the nearest socket."
---

SPS Plug Udon Support lets a world script read the size of a plug and its distance to the nearest socket. The measurements come from the plug the behaviour is attached to.

In a [world project](../../worlds/#sps-for-worlds), the support behaviour shares a GameObject with [SPS Plug](../sps-plug/). UdonSharp scripts read the measurements through a reference to that behaviour.

## Measurements

`_GetPlugLength()` and `_GetPlugRadius()` return the plug’s scaled dimensions in meters.

`_GetProximity()` returns the distance from the plug root to the nearest detected socket minus the plug length. Zero means the socket is exactly one plug length away. A negative value means it’s closer. With no socket in range the result is positive infinity.

## Example {#examples}

### Switch on an indicator

With the support behaviour assigned to `plug`, run this in your UdonSharp behaviour’s `Update()`. The indicator stays off when no socket is in range.

```csharp
float distance = plug._GetProximity();
indicator.SetActive(distance < 0f);
```
