---
title: "Remove Built-in Blinking"
description: "Disable the Avatar Descriptor’s eyelid animation."
---

Remove Built-in Blinking turns off the eyelid animation configured in the Avatar Descriptor. Use it when a custom animation should have full control of the eyelids.

On the avatar root, it sets **Eyelid Type** to **None** on the built Avatar Descriptor. A [Blink Controller](../blink-controller/) can then animate the same eyelids independently.

For a single expression such as a wink, the [Disable Blinking action](../../actions/disable-blinking/) pauses blinking only while that expression is active.

## Example {#examples}

### A mask with animated eyelids

If the face blinks while the mask stays open, remove the built-in blink and use one Blink Controller. Add a closed-eye action for the face and another for the mask in the same state. Watch both eyelids as they reopen.
