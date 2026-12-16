---
title: "Flipbook Builder"
description: "Select a preset with a radial slider."
---

Each page is a preset. The actions on one page run together. A [radial slider](../../components/toggle/#solution-2-create-a-slider) selects the page.

With **Passthrough at 0%**, zero is reserved for the off state. If you override the slider’s parameter bits, leave enough values for every page and the off state if you use it.

A page captures the final pose of its actions. If you put a clip on a page, it holds the last frame. To play an animation through, use [Animation Clip](../animation-clip/) directly on a switch.

On SDKs with adjustable bit widths, a two-bit unsigned slider has three synchronized values. It fits three pages, or two pages with **Passthrough at 0%**. VRCFury aligns page changes with those values and disables interpolation so other players see the same preset. If the build reports too many pages, increase the bit width or remove the override.

## Example

Put Smile on page 1 and Frown on page 2. For several clothing presets, follow the [outfit selector guide](../../guides/outfits/).

[![Flipbook Builder in the Unity Inspector](/img/actions/flipbook-builder.png)](/img/actions/flipbook-builder.png)
