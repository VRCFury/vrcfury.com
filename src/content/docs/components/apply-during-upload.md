---
title: "Apply During Upload"
description: "Set properties on the built avatar while keeping your editing pose."
---

Apply During Upload sets the starting values of objects, blendshapes and other animated properties on the built avatar. You can keep a different pose in Unity while fitting clothes or positioning props.

The selected [actions](../../actions/) run once during the build. They don’t create menu controls or keep overriding the property during play.

A [Toggle](../toggle/) with a **Turn On** action already starts with its target hidden by default. [Delete During Upload](../delete-during-upload/) removes the object entirely.

## Example {#examples}

### Roll sleeves down for the upload

1. Leave the shirt’s sleeves rolled up in Unity while you fit a wristwatch.
2. Add Apply During Upload to the shirt prefab. Choose a [BlendShape action](../../actions/blendshape/) and drag in the shirt renderer.
3. Select `RollSleeves` and set the value to `0`. The built avatar starts with its sleeves down. You can keep working on the watch in the scene.

[![RollSleeves set to zero on the shirt renderer](/img/components/apply-during-upload.png)](/img/components/apply-during-upload.png)
