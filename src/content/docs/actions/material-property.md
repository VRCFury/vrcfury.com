---
title: "Material Property"
description: "Animate a shader setting by name."
---

Material Property changes a shader property such as an emission color. Many shaders let you right-click a field to copy its property name. If you lock the shader, mark the property as animated before locking it.

All materials on the renderer that use that property name receive the change. To target one material, give its property a unique name if your shader supports it. See [Poiyomi’s Rename Animated](https://www.poiyomi.com/general/locking#rename-animated).

**Apply to all renderers on avatar** extends the change to other meshes too. This can be useful for an avatar-wide lighting control.

To replace the entire material in one slot, use [Material Swap](../material-swap/).

Use **Search** to pick a property from the assigned materials. Enter the whole property name, such as `_Color`. A name like `_Color.r` is ignored. VRCFury writes all four channels of a color or vector together.

For a texture, choose its scale and offset entry (`_MainTex_ST` for `_MainTex`). This changes the tiling and position of the image. If the value field has the wrong controls, right-click the value area to force Float, Color, Vector, or Texture Scale+Offset.

## Example

Set `_Glossiness` to 1 on a lantern using Unity’s Standard shader for a polished finish.

[![Material Property in the Unity Inspector](/img/actions/material-property.png)](/img/actions/material-property.png)
