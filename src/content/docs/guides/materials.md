---
title: Change a prop’s material
description: Switch a lantern between clear glass and glowing glass without replacing the whole mesh.
---

This lantern has a metal frame and a glass shade. One menu switch will light up the glass while leaving the frame alone. You’ll need two materials that work on the same mesh.

## Find the glass

1. Select the lantern’s mesh in the Hierarchy. In its **Mesh Renderer** or **Skinned Mesh Renderer**, expand **Materials**.
2. Find the element that contains `Glass`. Here it’s **Element 0**. Your model might put the frame first.
3. If you only have one material, duplicate it in the Project window. Name the copy `Glowing Glass` and change its emission or color. Keep the original on the renderer.

## Add the switch

1. Add a [Toggle](../../components/toggle/) to the lantern and set **Menu Path** to `Props/Lantern`.
2. Choose **Add Action → [Material Swap](../../actions/material-swap/)**. Drag the mesh from the Hierarchy into **Renderer**.
3. Choose the slot that lists Glass. Drag Glowing Glass from the Project window into **Material**.

[![The lantern’s first slot changes from Glass to Glowing Glass](/img/actions/material-swap.png)](/img/actions/material-swap.png)

## Try both materials

In Play Mode, open **Props → Lantern** in Gesture Manager. The glass should glow when the switch is on and return to clear glass when it’s off. If the frame changes instead, check the slot number.

For a brightness slider, use [Material Property](../../actions/material-property/) with a numeric emission setting supported by your shader. A material swap switches between two complete materials.
