---
title: Ship a prefab with a controller
description: Package an FX controller, a zoom slider and the menu that drives it.
---
A camera prefab can bring its own FX layer, menu, and zoom parameter. The person installing it only needs to put the prefab on their avatar.

## Make the camera self-contained

1. Put the lens and screen under a single `Camera` object. Record the animation relative to Camera so a clip targeting the lens uses `Lens`.
2. Create a Float named `Zoom` in the FX controller and in the expression parameters. Use the same name for the radial puppet in the expressions menu.
3. Add [Full Controller](../../components/full-controller/) to Camera. Assign the FX controller, menu, and expression parameters. Set the menu prefix to `Props/Camera`.

[![Camera controller, menu, and parameters on Full Controller](/img/components/full-controller.png)](/img/components/full-controller.png)

Leave Zoom out of **Global Parameters** unless another system needs to read it by that exact name.

## Test the package

Save Camera as a prefab and place it on a second avatar. Rename the instance, enter Play Mode and try **Props → Camera**. If the menu appears but zoom doesn’t move the lens, check the clip path and all three uses of `Zoom`.

Export the prefab with its controller, clips, menu, parameters, and assets you have permission to distribute. Leave out the test avatar and generated build files. Import the package into a clean project with [VRCFury installed](../../download/) to catch missing references.
