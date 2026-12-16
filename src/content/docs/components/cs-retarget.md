---
title: "CS Retarget"
description: "Set a prefab’s VRC Constraint target to an avatar bone."
---

CS Retarget lets a prefab’s VRC Constraints drive a bone on whichever avatar wears it. VRCFury looks up the bone at build time, so the prefab doesn’t need a reference to a particular skeleton.

**Bone to target** applies to every VRC Constraint on the same GameObject as CS Retarget. The target changes, but each constraint keeps its original sources.

If the chosen bone is missing, VRCFury removes the affected constraints. For a Head Chop target, use [HC Retarget](../hc-retarget/).

## Example {#examples}

### Target the wearer’s hips

Add CS Retarget to the object holding the **VRC Constraint**. Set **Bone to target** to **Hips**. The source list stays the same.

[![Hips selected as the target bone](/img/components/cs-retarget.png)](/img/components/cs-retarget.png)

Every VRC Constraint on that object now targets Hips at build time. Keep constraints for a different bone on a separate object.
