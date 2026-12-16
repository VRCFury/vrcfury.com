---
title: "HC Retarget"
description: "Point a prefab’s VRC Head Chop at the avatar’s head."
---

HC Retarget points a prefab’s VRC Head Chop at the Head bone of the avatar it’s installed on. This lets a locomotion prefab work with different skeletons.

HC Retarget expects **VRC Head Chop** on the same GameObject with **exactly one target bone**. During the build, that entry becomes a reference to the avatar’s Head bone.

[Show In First Person](../show-in-first-person/) handles a different case, where an accessory should stay visible to the wearer.

## Example {#examples}

### Reuse a locomotion prefab on two avatars

1. On the prefab, find the object with **VRC Head Chop**. Check that its target list contains **exactly one bone**.
2. Add HC Retarget to that same object. Keep the prefab independent of either avatar’s bone paths.
3. Build each avatar with a copy of the prefab. VRCFury replaces the target with that avatar’s Head bone, even if their skeletons use different names.
