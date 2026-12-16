---
title: "Delete During Upload"
description: "Exclude an object and its children from the build."
---

Delete During Upload leaves a group of objects in your Unity scene but removes them from the built avatar. This is useful for fitting models and other references you only need while editing.

Everything below the marked object is excluded too. VRCFury skips the other VRCFury components in that branch, so a [Toggle](../toggle/) can’t bring the objects back in game.

[Apply During Upload](../apply-during-upload/) can start an object hidden while keeping it available for animations.

## Example {#examples}

### Leave a fitting model in Unity

1. Put the reference body and measurement guides under an empty object called `Fitting`.
2. Keep the finished jacket outside that group, alongside `Fitting` in the Hierarchy.
3. Add Delete During Upload to `Fitting`. VRCFury skips the other VRCFury components inside it and removes the group from the build copy.

The jacket stays on the avatar. The reference body and guides are still in the scene when you return to editing.
