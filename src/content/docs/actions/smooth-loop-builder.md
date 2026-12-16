---
title: "Smooth Loop Builder"
description: "Blend between two states and back again."
---

Smooth Loop Builder blends from **State A** to **State B** and back. **Loop time (seconds)** sets the duration of a full cycle.

Each state supplies a pose. If a state contains an animation clip, the loop uses its last frame. Choose properties that can change gradually, such as a blendshape weight or a bone’s rotation. For a loop with more than two poses, use an [Animation Clip](../animation-clip/) with **Loop Time** enabled.

## Example

For a five-second breath, set Breathe to 0 in A and 100 in B. The chest reaches full expansion after 2.5 seconds.

[![Smooth Loop Builder in the Unity Inspector](/img/actions/smooth-loop-builder.png)](/img/actions/smooth-loop-builder.png)
