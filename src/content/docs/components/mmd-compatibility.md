---
title: "MMD Compatibility"
description: "Keep facial expressions and hand poses working in MMD worlds."
---

MMD dance worlds can take over animator layers and play facial expressions by blendshape name. MMD Compatibility keeps those shapes available and helps the world’s choreography play without interference from the avatar’s own animations.

## During a dance

On the avatar root, MMD Compatibility protects the relevant blendshapes during [mesh optimization](../blendshape-optimizer/), avoids layers commonly overwritten by MMD worlds, and disables conflicting hand animations.

**Advanced Settings** lets you pause additional layers or set a global Bool that your own controller can read while the dance is playing.

The detector watches for a world turning off the first FX layer after the base layer. A world that leaves it on won’t trigger the extra settings. Enter the exact FX layer names to pause. When detection ends, their weights return to 1.

## Example {#examples}

### Pause an idle animation during a dance

1. For an idle animation in a custom controller, open **Advanced Settings** and name the global Bool `Dancing`.
2. Add `Dancing` to the [Full Controller’s global parameters](../full-controller/#global-parameters) so both use the same name.
3. In the controller, leave the idle animation when `Dancing` is true and return when it’s false.
