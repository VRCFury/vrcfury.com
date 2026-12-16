---
title: "Bounding Box Fix"
description: "VRCFury adjusts mesh bounds automatically."
---

Unity uses a mesh’s bounds to decide when it can stop drawing the mesh. If an animation moves a sleeve or a prop outside those bounds, it can disappear while it’s still in view.

VRCFury now adjusts bounds automatically during the build. Bounding Box Fix may still appear on older prefabs, but new setups don’t need it.

If clothing stays visible but gets darker at certain positions, check [Anchor Override Fix](../anchor-override-fix/).

## Example {#examples}

### A sleeve disappears at the edge of the screen

Raise the avatar’s arm and move the camera until the torso leaves the frame. If the sleeve vanishes while the hand is still in view, compare the same angle in Play Mode. Unity decides when to hide a mesh using its bounds, which can be smaller than the animated sleeve.
