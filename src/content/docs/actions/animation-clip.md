---
title: "Animation Clip"
description: "Play a recorded or imported Unity animation."
---

A Unity animation clip can change several properties over time. Use a clip when timing matters, for example when a prop unfolds before it lights up. Enable **Loop Time** on the clip to repeat it.

VRCFury first looks for the animated objects relative to the object with the component. If the clip targets a child of a prefab, you can move the whole prefab without rewriting the clip’s paths. [Full Controller](../../components/full-controller/) uses a similar lookup.

To play a clip once as a prop appears, put it in the [toggle’s transition](../../components/toggle/#enable-transition-state). For a repeating motion with just two poses, [Smooth Loop Builder](../smooth-loop-builder/) can create the loop for you.

## Example

Assign a clip that opens a lantern’s shutters before turning on the light. Use **Record** to capture changes in Unity.

[![Animation Clip in the Unity Inspector](/img/actions/animation-clip.png)](/img/actions/animation-clip.png)
