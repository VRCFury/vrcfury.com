---
title: "UdonDI - Register Component"
description: "Share a scene component with Udon behaviours in world prefabs."
---

Register Component makes a scene object’s components available to Udon behaviours in other prefabs. Each prefab can request the reference by type and optional ID, so you can share one service across a world.

In a [world project](../../worlds/#udondi), registration covers every component on the same GameObject except editor-only components. [Inject Field](../udon-di-inject/) looks for a match when the scene builds or enters Play Mode.

A type alone is enough when there’s only one match. Distinct **Registered ID** values let two instances of the same type serve different parts of the world.

## Example {#examples}

### Share a lobby access controller

1. On the lobby access controller, set **Registered ID** to `Lobby`.
2. If another controller manages the stage, register that one as `Stage`.
3. On each lobby video player, use [Inject Field](../udon-di-inject/) with `Lobby`. The stage controller can use the same script without getting picked by mistake.
