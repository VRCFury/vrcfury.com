---
title: "Global Collider"
description: "Let a prop touch other players’ PhysBones and trigger haptics."
---

Global Collider lets a part of your avatar or a prop interact with other players’ PhysBones and trigger haptics. It borrows one of the avatar’s finger collider slots, so it works on objects far from the hands.

The collider follows the object it’s attached to. **Root Transform Override** lets it follow another Transform instead. **Radius** and **Height** define the contact area.

## Finger colliders

Each Global Collider takes a finger collider slot. VRCFury looks for disabled fingers first, then reuses active slots if necessary. Check that you can still interact with the fingers you use most.

Use [Touch Sender](../touch-sender/) if you only need haptics. Use [Advanced Collider](../advanced-collider/) to replace a specific collider on the Avatar Descriptor.

## Example {#examples}

### Add a collider to a tail tip

1. Create an empty object under the last tail bone. Place it at the center of the fluffy tip.
2. Add Global Collider there. Leave **Root Transform Override** empty to use the object you just positioned.
3. Fit the capsule to the tip. At unit scale, `0.05` for **Radius** gives a width of 10 cm. The example uses `0.16` for **Height**.

[![Tail collider with a radius of 0.05 and height of 0.16](/img/components/global-collider.png)](/img/components/global-collider.png)
