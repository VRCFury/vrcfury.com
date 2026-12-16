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

## Face Tracking

With VRChat SDK Avatars 3.10.6 or later, a prefab can add face tracking to an existing avatar base or drive a separate mesh with its own expressions. In both cases, the mesh needs blendshapes for the movements you want to track.

### Add face tracking to an avatar base {#avatar-base}

If the avatar already has facial blendshapes but no face tracking setup, you can distribute the mappings in a prefab. The prefab doesn’t need its own copy of the face mesh.

In **Face Tracking Meshes**, choose **Object Path** and enter the path from the avatar root. For example, if the face mesh is on `Avatar/Body`, enter `Body`. VRCFury looks for it on the avatar when you build, even if Full Controller is on a separate prefab.

You can now [map the avatar’s blendshapes](#blink-example). If the mesh is directly under the avatar root, you’ll also see [speech and eye movement settings](#speech-and-eye-movement) for the whole avatar. Here, lip sync has less influence while face tracking is active.

[![Object Path set to Body, with Dampen Visemes selected and Dampen Amount set to 0.75](/img/components/full-controller-face-base.png)](/img/components/full-controller-face-base.png)

### Track a separate mesh {#separate-mesh}

A hand puppet can open its mouth when you open yours, even if the avatar has no matching blendshape. In the puppet prefab’s Full Controller, choose **Object Reference** under **Face Tracking Meshes** and drag in the puppet’s Skinned Mesh Renderer.

If a mask or other accessory just needs to copy the face’s movements, use [BlendShape Link](../blendshape-link/#face-accessories). You can pair shapes even when their names differ.

### Map tracking inputs {#tracking-inputs}

In **Face Tracking Blendshape Sets**, click **+** to create a set. Map the tracking inputs to the blendshapes on the meshes you selected. Give each set a different name within this Full Controller.

For the hand puppet, name the set `Puppet`. Open the **Jaw** tab and assign the puppet’s `OpenMouth` blendshape to `JawOpen`. The avatar’s own mouth can use a different shape.

[![Hand Puppet selected by object reference with JawOpen mapped to OpenMouth](/img/components/full-controller-face-tracking.png)](/img/components/full-controller-face-tracking.png)

Use **Face Tracking Parameter Behaviours** for rules such as forwarding a tracking value to an Animator parameter. If an external controller needs to read that parameter by its original name, add it to [Global Parameters](#global-parameters).

You can copy sets and behaviours from the SDK's editor and paste them into the corresponding lists. **Paste** appends entries. Assign the meshes separately. When moving a setup off the Avatar Descriptor, remove the original face tracking mesh assignments. Each renderer can belong to only one Full Controller or the descriptor.

At build time, VRCFury gives imported sets unique names and updates references in the imported controllers and behaviours. If an expression does nothing, look for **Unresolved Face Tracking mappings** in the [build work log](../../faq/#build-log). A shape has to exist on at least one of the meshes assigned here.

The finished avatar can have up to **16 face tracking meshes**, **128 sets**, and **128 parameter behaviours**. These limits include the Avatar Descriptor and other prefabs. Each parameter behaviour can combine up to 32 tracking inputs.

### Speech and eye movement

These options appear when at least one listed mesh is directly under the avatar root, whether you selected it by path or by reference. For example, `Body` qualifies, but `Head/Face` is one level too deep. **Viseme Dampening** controls how speech and mouth tracking interact across the avatar.

* **None** leaves both at full strength.
* **Dampen Tracking** reduces mouth tracking while visemes are active.
* **Dampen Visemes** reduces the effect of speech while tracking is active.

**Dampen Amount** ranges from 0 to 1. If your own animations rotate the eyes, **Disable Avatar Descriptor Eye Bone Rotation** lets them take over.

If the descriptor already uses this mesh for lip sync or blinking, VRCFury carries those blendshape assignments into face tracking. You don’t need to enter them a second time. Jaw and eyelid bones can’t be converted this way. Switch the corresponding descriptor setting to blendshapes before adding inputs that need it.

## Advanced Options

### Global Parameters

VRCFury renames parameters so copies of a prefab can work independently. To share a value with the avatar, another prefab, or OSC, list its name here. Built-in parameters like `IsLocal` and `GestureLeft` already keep their names.

Use `Camera/*` to share a prefix or `*` to share everything. An exception such as `!Camera/Zoom` keeps that parameter private.

For a PhysBone, keep the base name and its outputs together. If the PhysBone’s parameter is `Sleeve` and your controller reads `Sleeve_Stretch`, leave both private or share `Sleeve` and `Sleeve_*`. Sharing only `Sleeve_Stretch` can leave the PhysBone writing to a different name.

### Smooth Parameters

For FX parameters, the duration is the number of seconds to reach 90% of a new value. Try a short duration for a zoom control that jumps between positions.

Choose the smallest **Supported Range** that covers the input. The nonnegative range avoids jitter. For signed values, use -1 to 1 unless the controller needs a wider range.

### Path Rewrite Rules

If older clips target `Props/Camera/Lens`, rewrite the prefix so the clips point at `Lens` inside the prefab. Check the result after moving the prefab in the Hierarchy.

Rules run in order. A prefix matches the object and its children, so `Arm` also matches `Arm/Hand` but leaves `Armature` alone. **Delete it** removes matching animation curves from the imported copy. It leaves the GameObjects in place.

### Inject Parameters

Choose the GameObject with an SPS plug or socket as the **Source Object**. Under **Parameter**, select the measurement you need. **Target Param** is the name your controller reads. For example, to pass a socket’s depth to an FX float called `Depth`, choose **Depth** and set **Units** to **Local**. See [SPS measurements and units](../../sps/animations/#inject-parameters).

[![Advanced Options keeps Camera/Zoom private, rewrites Props/Camera/Lens to Lens and sends the socket’s local depth to Depth](/img/components/full-controller-advanced.png)](/img/components/full-controller-advanced.png)

### Avatar settings

* **Force all synced parameters to be un-saved** clears the Saved flag on imported parameters. Their values reset when the avatar reloads.
* **Overwrite Locomotion** replaces the descriptor's matching Base, T-Pose, IK Pose or Sitting controller. Turn it off to append layers instead. Only one replacement can own a given layer type.
* **Root bindings always apply to avatar** sends curves with an empty path to the avatar root. Leave it off when those curves should animate the prefab itself.

## Debug info

Review paths VRCFury couldn’t find under the prefab. A path such as `Body` may intentionally point to the avatar. Check other paths for spelling or an extra parent. For the avatar’s own controllers, see [Descriptor Debugger](../descriptor-debugger/).

## Example {#examples}

### Set up blinking on an avatar base {#blink-example}

Suppose the avatar’s `Body` mesh has separate `Blink_L` and `Blink_R` shapes. Under **Face Tracking Meshes**, choose **Object Path** and enter `Body`. Create a blendshape set named `Eyes`.

In the **Eyes** tab, search for `EyeClosed`. Map `EyeClosedLeft` to `Blink_L` and `EyeClosedRight` to `Blink_R`. Leave the set weight at 1 so a full blink closes the eyes completely. Check the mesh assignments on the [test copy](../../faq/#build-log) before exporting the prefab.

### Give a camera its own submenu

1. Add Full Controller to the camera prefab’s root. Drop the controller that animates zoom and flash into **Controller** and select **FX**.
2. Add the camera’s expressions menu under **Menu**. Set **Prefix** to `Props/Camera` to put both controls there.
3. Under **Parameters**, add the expression parameters asset containing the names used by the menu and controller.

[![Camera controller, menu prefix and parameters on one prefab](/img/components/full-controller.png)](/img/components/full-controller.png)
