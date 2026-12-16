---
title: "Global Collider"
description: "Let a prop touch other players’ PhysBones and trigger haptics."
---

Global Collider lets a part of your avatar or a prop interact with other players’ PhysBones. You can put one on the tip of a tail or the end of a prop, far from the avatar’s hands.

The collider follows the object it’s attached to. **Root Transform Override** lets it follow another Transform instead. **Radius** and **Height** define the contact area.

## Finger colliders

VRCFury reserves a finger slot for each Global Collider, starting with unused slots. With VRChat SDK Base 3.10.4 or later, it can leave the actual finger in place by creating a global PhysBone collider. The avatar has room for four of these, including any you already added.

When the SDK can’t create a suitable global collider or those four slots are full, VRCFury moves the finger collider to the prop. Check that the fingers you use most still work. A build can run out of available finger slots even when some fingers stayed in place.

Use [Touch Sender](../touch-sender/) if you only need haptics. Use [Advanced Collider](../advanced-collider/) to replace a specific collider on the Avatar Descriptor.

## Example {#examples}

### Add a collider to a tail tip

1. Create an empty object under the last tail bone. Place it at the center of the fluffy tip.
2. Add Global Collider there. Leave **Root Transform Override** empty to use the object you just positioned.
3. Fit the capsule to the tip. At unit scale, `0.05` for **Radius** gives a width of 10 cm. The example uses `0.16` for **Height**.

[![Tail collider with a radius of 0.05 and height of 0.16](/img/components/global-collider.png)](/img/components/global-collider.png)
