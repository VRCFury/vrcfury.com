---
title: "SPS Plug"
description: "Set the origin, direction, and mesh for SPS deformation."
---

SPS Plug defines the part of a mesh that bends toward an [SPS Socket](../sps-socket/). Its position marks the base of the bend. SPS measures the mesh in its starting pose to determine the length and radius used for deformation and contacts.

## Check the mesh and its measurements

1. Straighten and fully extend the mesh. Choose **Tools → VRCFury → SPS → Create Plug**.
2. Parent the plug to the bone nearest the base, or to the renderer for an unrigged mesh. Place it at the base with the curved end of the outline toward the tip.
3. Compare the outline in the Scene view with **Debug Info**. Look for the correct renderer and material slots before adjusting the length or radius.

[![Debug Info shows the Capsule renderer and its detected dimensions](/img/components/sps-plug.png)](/img/components/sps-plug.png)

If the outline includes part of the body, mask the unwanted area in white. For a different resting pose, set it in **Post-Bake Actions** so it doesn’t affect the measurements.

Test with an [SPS Socket](../sps-socket/). The [plug setup guide](../../sps/#how-to-set-up-a-plug) covers Auto-Rig and animated blendshapes. [Depth animations](../../sps/#depth-animations) can drive additional effects.
