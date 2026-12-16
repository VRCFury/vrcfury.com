---
title: "Advanced Visemes"
description: "Drive jaw bones, mouth shapes, or flipbook frames from speech."
---

A viseme is the mouth pose for a speech sound. Advanced Visemes lets each sound VRChat detects drive a set of actions, so lip sync can move bones, change several blendshapes or swap mouth images.

Each row holds the [actions](../../actions/) for one sound. A rigged jaw can use a clip that rotates the jaw bone. A face mesh can use several blendshapes together.

For a mouth drawn on a texture, **Instant Mode** switches directly between images. This avoids showing two mouth shapes during the transition.

## Matching a face accessory

VRChat’s Viseme parameter only gives VRCFury an estimate of the mouth pose. A separately animated mask can lag behind the face or move in visible steps. For closer alignment, drive both meshes with the same actions and disable the descriptor’s own lip sync, or merge the meshes in your modeling tool.

For a simple voice indicator, use [When-Talking State](../when-talking-state/). See also the [request for individual viseme weights](https://feedback.vrchat.com/feature-requests/p/provide-individual-viseme-levels-as-avatar-float-parameters).

## Example {#examples}

### Open the jaw for “ah”

1. On the **aa** row, add a [BlendShape action](../../actions/blendshape/) and choose the face renderer.
2. Select the shape that opens the jaw, such as `JawOpen`. Set its value to the widest pose you want for this sound.
3. Add [actions](../../actions/) for the other sounds. Try alternating “ah” and “oo” to check the difference between **aa** and **U**.

[![JawOpen at 100 for the aa viseme](/img/components/advanced-visemes.png)](/img/components/advanced-visemes.png)
