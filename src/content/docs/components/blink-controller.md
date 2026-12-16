---
title: "Blink Controller"
description: "Animate blinking on the face, a mask, or a companion."
---

Blink Controller animates a repeating blink from a closed-eye pose you choose. It can replace the avatar’s usual blink or give a mask or companion its own eyelid animation.

**Blinking State** is the pose with the eyelids fully closed. A [blendshape](../../actions/blendshape/) or a single-frame clip can define that pose. VRCFury handles closing and reopening the eyes.

## Blinking during expressions

A wink can include [Disable Blinking](../../actions/disable-blinking/) to keep the other eye open. If the Avatar Descriptor is still blinking the same eyelids independently, [Remove Built-in Blinking](../remove-built-in-blinking/) gives the controller sole control.

## Example {#examples}

### Close both eyes with one shape

1. Under **Blinking State**, add a [BlendShape action](../../actions/blendshape/).
2. Select the face renderer and set `Blink` to `100`. If the eyelids have separate shapes, add one action per eye.
3. Watch a few blinks. In **Advanced**, adjust the transition time for speed and the hold time for how long the eyes stay shut.

[![Blinking State closes the eyelids with Body’s Blink shape](/img/components/blink-controller.png)](/img/components/blink-controller.png)
