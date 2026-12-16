---
title: "Full Controller"
description: "Bundle an animator, menu, and parameters with a prefab."
---

Full Controller lets a prefab carry its own Animator Controllers, menus and parameters. VRCFury merges them into the avatar at build time, so the person installing the prefab can keep their existing controllers.

A [Toggle](../toggle/) is enough for a simple switch. Full Controller is useful when the prefab already has its own animation logic or several controls that share parameters.

## What gets merged

* **Controller** pairs each Animator Controller with a playable layer, such as FX. Multiple controllers can contribute to the same layer.
* **Menu** contains the controls the prefab adds. An empty **Prefix** puts them at the top level. A path places them inside a submenu.
* **Parameters** lists the expression parameter assets the menu and controllers use.

The GameObject holding Full Controller is the starting point for animation paths. For a self-contained prefab this is usually its root.

## Animation Paths

Record paths relative to the prefab root. For a lens under `Camera/Lens`, put Full Controller on Camera and animate `Lens`. VRCFury checks the prefab first, then the avatar root. If both contain a Lens, the prefab wins.

Prefer Write Defaults On when authoring reusable controllers. VRCFury can [align Write Defaults](../fix-write-defaults/) with the avatar. If a state relies on values carrying over from an earlier state, converting it from Off to On can change the result.

## Advanced Options

### Global Parameters

VRCFury renames parameters so copies of a prefab can work independently. To share a value with the avatar, another prefab, or OSC, list its name here. Built-in parameters like `IsLocal` and `GestureLeft` already keep their names.

Use `Camera/*` to share a prefix or `*` to share everything. An exception such as `!Camera/Zoom` keeps that parameter private.

### Smooth Parameters

For FX parameters, the duration is the number of seconds to reach 90% of a new value. Try a short duration for a zoom control that jumps between positions.

### Path Rewrite Rules

If older clips target `Props/Camera/Lens`, rewrite the prefix so the clips point at `Lens` inside the prefab. Check the result after moving the prefab in the Hierarchy.

## Debug info

Review paths VRCFury couldn’t find under the prefab. A path such as `Body` may intentionally point to the avatar. Check other paths for spelling or an extra parent. For the avatar’s own controllers, see [Descriptor Debugger](../descriptor-debugger/).

## Example {#examples}

### Give a camera its own submenu

1. Add Full Controller to the camera prefab’s root. Drop the controller that animates zoom and flash into **Controller** and select **FX**.
2. Add the camera’s expressions menu under **Menu**. Set **Prefix** to `Props/Camera` to put both controls there.
3. Under **Parameters**, add the expression parameters asset containing the names used by the menu and controller.

[![Camera controller, menu prefix and parameters on one prefab](/img/components/full-controller.png)](/img/components/full-controller.png)
