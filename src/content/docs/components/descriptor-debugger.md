---
title: "Descriptor Debugger"
description: "Inspect the controllers assigned to the base avatar."
---

Descriptor Debugger checks animations in the controllers assigned to the Avatar Descriptor. It helps you track down clips that still refer to objects you’ve renamed, moved or removed.

Warnings in the Inspector include the animation paths you can compare with the Hierarchy. The debugger makes no changes to the upload.

For a controller supplied by a prefab, the [Full Controller debug info](../full-controller/#debug-info) shows which paths VRCFury couldn’t resolve relative to that prefab.

## Example {#examples}

### Find a clip that still uses an old path

Suppose a sleeve toggle stopped working after you moved `Jacket` under `Outfits`.

1. Add Descriptor Debugger to the avatar and read the warnings in the Inspector.
2. Look for the old path, such as `Jacket/Sleeve`, in the controllers assigned to the Avatar Descriptor.
3. Compare it with `Outfits/Jacket/Sleeve` in the Hierarchy. Update the clip or restore the original hierarchy.
