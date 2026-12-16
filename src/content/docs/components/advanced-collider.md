---
title: "Advanced Collider"
description: "Override a specific collider in the Avatar Descriptor."
---

Advanced Collider replaces one of the Avatar Descriptor’s built-in colliders. It’s useful for hands, paws or other body parts that extend beyond the standard contact area.

## Collider settings

On the avatar root, **Collider** identifies the slot to replace. **Transform** sets the center and orientation of its replacement. **Radius** and **Height** control its size, which you can check in the Scene view.

[Global Collider](../global-collider/) can pick a finger slot automatically when the specific slot doesn’t matter.

## Example {#examples}

### Center the hand collider on a paw

1. Create an empty `Right Paw` under the right hand bone and position it in the middle of the paw.
2. Add Advanced Collider to the avatar root. Click **Select**, pick `handR` and assign Right Paw as **Transform**.
3. For a round paw 20 cm across at unit scale, set **Radius** to `0.1` and **Height** to `0`.

[![Right Paw replaces the right hand collider with a sphere](/img/components/advanced-collider.png)](/img/components/advanced-collider.png)
