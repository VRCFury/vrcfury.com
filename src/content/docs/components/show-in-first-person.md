---
title: "Show In First Person"
description: "Keep a head accessory visible to the wearer."
---

VRChat normally hides the avatar’s head and its accessories from the wearer. Show In First Person keeps selected parts visible in your own view, which is useful for glasses, visors and displays.

On SDKs with VRC Head Chop, an accessory already under **Head** keeps its parent. VRCFury adds it to Head Chop’s list of visible parts. An object elsewhere on the avatar moves under **Head** with its world position preserved. Marking a whole helmet can put its lining in front of your eyes.

The same object can’t also use [Armature Link](../armature-link/) to follow a different bone.

## Example {#examples}

### See through a visor

1. Separate the lens from the helmet shell in the Hierarchy.
2. Put Show In First Person on the lens object. Leave the shell with the rest of the helmet.
3. Check the view from inside the avatar. If the frame blocks your vision, check whether it’s a child of the lens.
