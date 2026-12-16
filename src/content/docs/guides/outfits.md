---
title: Change clothes with an outfit selector
description: Switch between a jacket and a hoodie with separate menu buttons or a single slider.
---
For a few named outfits, separate menu buttons let you see which one is active. A radial slider fits more outfits under a single icon. Both approaches work with [linked clothing](../../clothes/).

## Separate buttons

1. Add a [Toggle](../../components/toggle/) for a jacket. Enter `Outfits/Jacket` in **Menu Path**.
2. Choose [Object Toggle](../../actions/object-toggle/) and **Turn On**. Drag in the jacket’s mesh object. Keep the object with the VRCFury setup active.
3. Under **Options**, enable **Exclusive Tags** and enter `tops`.
4. Repeat for a hoodie, using `Outfits/Hoodie` and the same tag.

[![The jacket toggle shares the tops tag with the hoodie](/img/guides/outfits.png)](/img/guides/outfits.png)

In Play Mode, select Jacket, then Hoodie. The jacket should disappear. Switch Hoodie off to check what the avatar wears when neither is selected. To keep a shirt on by default, add a shirt toggle with the same tag and enable **Exclusive Off State** on that toggle.

## One slider

1. Create a single toggle named `Outfits/Style` and enable **Use a Slider (Radial)**.
2. Add [Flipbook Builder](../../actions/flipbook-builder/). Give the jacket and hoodie one page each.
3. Put the jacket’s **Turn On** action on the first page and the hoodie’s on the second. Add a [Material Swap](../../actions/material-swap/) to the jacket page if the shoes should change color with it.
4. Enable **Passthrough at 0%** if you want the base outfit at zero. Leave the parameter bit width automatic.

Test both ends of the slider and the middle. If clothing stays visible on another page, check the default visibility of each mesh and whether another toggle controls the same object.
