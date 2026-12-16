---
title: "Set an FX Float"
description: "Drive a parameter in the FX controller."
---

Set an FX Float animates a parameter in the FX controller. VRCFury can convert an existing Bool or Int to a Float and adjust its conditions.

:::caution
Choose a parameter that only animations control. A menu or VRChat can’t drive that same parameter. Built-in VRChat parameters are unavailable.
:::

## Example

Set `Glow` to 1 for a [Full Controller](../../components/full-controller/#global-parameters) that reads it as a global parameter. Use [Material Property](../material-property/) if you only need to change the shader.

[![Set an FX Float in the Unity Inspector](/img/actions/set-an-fx-float.png)](/img/actions/set-an-fx-float.png)
