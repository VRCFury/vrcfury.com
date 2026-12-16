---
title: "Blendshape Optimizer"
description: "Bake static shapes into meshes to reduce memory use."
---

BlendShape Optimizer reduces mesh memory by baking fixed adjustments into the mesh. The avatar keeps the shape you chose in Unity without carrying a separate slider for each permanent adjustment.

## Which shapes are kept?

The optimizer runs across the avatar from the root. It keeps shapes used by animations or the Avatar Descriptor and bakes unused ones at their current weights. A shape can still be removed if its changes to vertex positions and normals are negligible.

[MMD Compatibility](../mmd-compatibility/) preserves the shapes that dance worlds expect to find by name.

## Example {#examples}

### Which sliders survive the build?

* **Cheeks at 30%** stays at that value in every expression. VRCFury bakes the rounder cheeks into the mesh and removes the slider.
* **Smile at 0%** goes to 100% when you make a [peace sign](../gestures/). The animation still needs that slider, so it stays.
