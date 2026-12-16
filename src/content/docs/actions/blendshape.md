---
title: "BlendShape"
description: "Set the weight of a facial expression or other mesh shape."
---

A blendshape changes the shape of a mesh. Its weight controls how much of the change you see, from a hint of a smile to a full grin.

Drag the mesh into **Renderer**, then use **Search** to pick a shape and set its weight.

**Apply to all renderers on avatar** changes every mesh with a matching blendshape name. Leave it off if two items happen to use the same name for different shapes.

## Example

In [Gestures](../../components/gestures/), choose **Right** and **Victory**. Setting `Smile` on `Body` to 100 makes the avatar smile when you make a peace sign.

[![BlendShape in the Unity Inspector](/img/components/gestures.png)](/img/components/gestures.png)
