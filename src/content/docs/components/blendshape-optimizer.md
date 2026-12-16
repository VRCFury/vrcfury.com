---
title: "Blendshape Optimizer"
description: "Bake static shapes into meshes to reduce memory use."
---

BlendShape Optimizer reduces mesh memory by baking fixed adjustments into the mesh. The avatar keeps the shape you chose in Unity without carrying a separate slider for each permanent adjustment.

## Which shapes are kept?

The optimizer runs across the avatar from the root. It keeps shapes used by animations or the Avatar Descriptor and bakes unused ones at their current weights. A shape can still be removed if its changes to vertex positions and normals are negligible.

[MMD Compatibility](../mmd-compatibility/) preserves the shapes that dance worlds expect to find by name.

VRCFury checks every frame before discarding a shape as negligible. No vertex may move more than 0.01% of the mesh’s longest dimension, and no normal may change by more than 0.0001. A single larger change keeps the whole shape. Tangents are ignored. Legacy viseme entries keep their names even when their tiny changes are cleared.

If a slider disappears, look up the mesh in the [build work log](../../faq/#build-log). It distinguishes fixed weights from tiny changes and lists the largest changes it found.

## Example {#examples}

### Which sliders survive the build?

* **Cheeks at 30%** stays at that value in every expression. VRCFury bakes the rounder cheeks into the mesh and removes the slider.
* **Smile at 0%** goes to 100% when you make a [peace sign](../gestures/). The animation still needs that slider, so it stays.
