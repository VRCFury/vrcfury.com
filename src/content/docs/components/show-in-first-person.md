---
title: "Show In First Person"
description: "Keep a head accessory visible to the wearer."
---

VRChat normally hides the avatar’s head and its accessories from the wearer. Show In First Person keeps selected parts visible in your own view, which is useful for glasses, visors and displays.

VRCFury moves the marked object and its children directly under **Head**, preserving their world positions. That makes the choice of parent important. Marking a whole helmet also brings its interior into view.

The same object can’t also use [Armature Link](../armature-link/) to follow a different bone.

## Example {#examples}

### See through a visor

1. Separate the lens from the helmet shell in the Hierarchy.
2. Put Show In First Person on the lens object. Leave the shell with the rest of the helmet.
3. Check the view from inside the avatar. If the frame blocks your vision, check whether it’s a child of the lens.
