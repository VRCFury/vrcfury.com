---
title: "Anchor Override Fix"
description: "Sample light probes at the same point for the body and clothing."
---

Unity can sample different light probes for the body and clothes. Anchor Override Fix makes the meshes sample lighting at the same point on the chest, which can prevent a visible seam as you move between bright and dark areas.

One component on the avatar root covers the body and clothing. Each mesh still uses its own materials and shaders, so differences in how they respond to the same light can remain.

A mesh that disappears entirely as the camera turns may have a [bounds issue](../bounding-box-fix/).

If the rig has no Chest bone, VRCFury uses Hips. It skips renderers on or below a Rigidbody or a world constraint, including a constraint animated to freeze in place. A dropped prop can then sample light near the prop as you walk away.

## Example {#examples}

### A jacket goes dark in a doorway

1. Stand where the room lighting changes. Turn slowly and watch the seam between the collar and neck.
2. Add Anchor Override Fix once to the avatar root. VRCFury gives the meshes a shared lighting anchor at the chest.
3. Check the same doorway again. If the difference stays the same everywhere, compare the materials and shaders on the two meshes.
