---
title: "Material Property"
description: "Animate a shader setting by name."
---

Material Property changes a shader property such as an emission color. Many shaders let you right-click a field to copy its property name. If you lock the shader, mark the property as animated before locking it.

All materials on the renderer that use that property name receive the change. To target one material, give its property a unique name if your shader supports it. See [Poiyomi’s Rename Animated](https://www.poiyomi.com/general/locking#rename-animated).

**Apply to all renderers on avatar** extends the change to other meshes too. This can be useful for an avatar-wide lighting control.

To replace the entire material in one slot, use [Material Swap](../material-swap/).

## Example

Set `_Glossiness` to 1 on a lantern using Unity’s Standard shader for a polished finish.

[![Material Property in the Unity Inspector](/img/actions/material-property.png)](/img/actions/material-property.png)
