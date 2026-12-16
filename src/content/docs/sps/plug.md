---
title: Set up a plug
---

The [SPS Plug](../../components/sps-plug/) marks the base of the deforming mesh and its direction. Keep the mesh **straight and fully extended** while you work. SPS uses this pose to measure it.

1. With [VRCFury installed](../../download/), choose **Tools → VRCFury → SPS → Create Plug**.
2. For a rigged mesh, parent the new object to the bone nearest the base. For an unrigged mesh, put it under the object with the renderer.
3. Move the flat end of the orange outline to the base. Rotate the plug until the rounded end points toward the tip.

Use **Post-Bake Actions** for a different resting pose in game.

[![Plug gizmo with its base at the flat end and its rounded cap at the tip](/img/sps/plug-gizmo.png)](/img/sps/plug-gizmo.png)

Existing DPS/TPS materials are supported: SPS imports their settings and disables their original deformation when applying SPS deformation. A normal, non-deforming shader is still preferred. See [upgrading legacy content](../upgrade/#if-you-still-use-dps-or-tps).

## Plug Options Worth Knowing

* `Enable Deformation`
  * Makes the mesh deform toward sockets.
* `Auto-Rig`
  * Adds bones and a physbone to a static mesh so it can sway.
* `Deformation Active (Animatable)`
  * Can be animated to temporarily disable deformation. See [toggling deformation](../plug/#disabling-sps-plug-deformation-with-a-toggle-or-animation).
* `Animated blendshapes to keep while deforming`
  * Lists blendshapes that should continue animating during deformation.

## Size and Masking {#size-and-masking}

Compare the orange outline with the mesh. If it covers part of the body or another object, check the attached renderers first. Turn off **Automatically find mesh** to select them yourself. **Patching Material Slots** lists the slots SPS found on those renderers.

For a plug that shares a mesh with the body, **Automatically mask using bone weights** limits deformation to the rigged area. An additional texture mask can exclude more vertices. Paint white over anything SPS should leave alone. Those vertices also stop contributing to the detected length.

If the outline still misses the tip or is too wide, turn off **Detect length from mesh** or **Detect radius from mesh** and enter that measurement manually. Check the radius against half the width of the mesh.

## Disabling SPS Plug Deformation with a Toggle or Animation

Add [Enable SPS](../../actions/enable-sps/) to a [Toggle](../../components/toggle/) and drag in the plug. Deformation starts off and runs while the toggle is on. You can also animate **Deformation Active (Animatable)** directly.

## Scaling SPS Plugs

These are allowed while deformation is enabled:

1. Uniformly scaling a parent of the SPS Plug
2. Animating blendshapes listed in `Animated blendshapes to keep while deforming`, as long as they do not change plug length
3. Positioning, rotating, scaling, or shaping the plug in the editor's default pose

For animations that move bones outside the plug’s parent chain or change its length, turn off **Deformation Active (Animatable)** for the duration of the animation.
