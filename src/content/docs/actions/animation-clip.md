---
title: "Animation Clip"
description: "Play a recorded or imported Unity animation."
---

A Unity animation clip can change several properties over time. Use a clip when timing matters, for example when a prop unfolds before it lights up. Enable **Loop Time** on the clip to repeat it.

VRCFury first looks for the animated objects relative to the object with the component. If the clip targets a child of a prefab, you can move the whole prefab without rewriting the clip’s paths. [Full Controller](../../components/full-controller/) uses a similar lookup.

To play a clip once as a prop appears, put it in the [toggle’s transition](../../components/toggle/#enable-transition-state). For a repeating motion with just two poses, [Smooth Loop Builder](../smooth-loop-builder/) can create the loop for you.

**Record** opens Unity’s Animation window. With an empty clip field, you’ll be asked where to save a new `.anim` file. With a clip assigned, you’ll edit that clip. Duplicate it first if other prefabs use it.

While recording, select the object in the Hierarchy and change the properties you want to capture. Stop recording in the Animation window. A single pose works for an on/off switch. On a [radial slider](../../components/toggle/#use-slider-wheel), turning the dial moves through the clip from beginning to end.

## Example

Assign a clip that opens a lantern’s shutters before turning on the light. Use **Record** to capture changes in Unity.

[![Animation Clip in the Unity Inspector](/img/actions/animation-clip.png)](/img/actions/animation-clip.png)
