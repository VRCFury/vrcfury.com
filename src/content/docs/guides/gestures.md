---
title: Set up hand gestures
description: Make a smile and a closed-eye expression you can use separately or together.
---
This pair of gestures lets you smile with one hand and close your eyes with the other. You can use either expression alone or both together.

## A right-handed smile

1. Select the avatar root and add [Gestures](../../components/gestures/).
2. Choose **Right** and **Victory**. Add a [BlendShape](../../actions/blendshape/) action.
3. Drag in the face renderer. Use **Search** to pick the smile shape on your avatar and set its weight.

[![Right-hand Victory with the Smile shape](/img/components/gestures.png)](/img/components/gestures.png)

## Close the eyes with the other hand

1. Use the **+** below the gesture list to add a new sign. Choose **Left** and **Fist**.
2. Add a BlendShape action for the closed-eye shape. If the eyes have separate shapes, add both in this row.
3. Use the **+** inside that row for [Disable Blinking](../../actions/disable-blinking/) so automatic blinking won’t interrupt the pose.

## Test the combinations

In Gesture Manager, try each sign alone, then hold both. Relax one hand at a time. If a second expression appears, check whether the base avatar already uses that sign before [removing its built-in gestures](../../components/remove-hand-gestures/).
