---
title: Make a clothing prefab
description: Connect a clothing rig and match its fit to the avatar’s body sliders.
---

Rigged clothing needs bones that match the avatar it was made for. If the artist already included a VRCFury setup, follow their installation instructions before adding another link.

## Attach the clothing rig {#a-linking-the-armature}

1. Drag the clothing prefab onto the avatar root. Expand the prefab and find the first bone that has a counterpart on the avatar, usually Hips.
2. Add [Armature Link](../components/armature-link/) to the clothing prefab. Drag the **clothing’s** Hips into **Link From**. Set **Link To** to the **avatar’s** Hips.
3. Enable **Recursive** to match the bones below Hips. If the garment starts at Chest instead, match Chest on both sides.
4. Enter Play Mode and move an arm. Check that the sleeve follows the elbow and wrist.

[![Armature Link from the clothing’s Hips to the avatar’s Hips](/img/components/armature-link.png)](/img/components/armature-link.png)

### Clothes change size or flip over {#warning-about-mis-matched-rigs}

If the fit is correct before Play Mode, try turning off **Align Rotation** under **Advanced Options**. When publishing clothes, correct the bone rotations in the source rig if possible. Disabling alignment can leave the garment out of place on a posed avatar.

## Match body sliders {#b-linking-the-blendshapes-optional}

If the sweatshirt has its own waist shape, link it to the body slider so both meshes change together.

1. Add [BlendShape Link](../components/blendshape-link/) beside Armature Link. Enter the name of the avatar’s body mesh object, such as `Body`.
2. Add the sweatshirt’s Skinned Mesh Renderer to **Skinned meshes to link**. Include any other pieces that follow the same sliders.
3. Check **Debug Info**. If the body uses `Waist` and the shirt uses `Waist_Shirt`, pair the two names in **Advanced Options**.

[![The sweatshirt follows Waist on Body](/img/components/blendshape-link.png)](/img/components/blendshape-link.png)

### Blinks and speech {#warning-about-visemes-and-blink-blendshapes}

BlendShape Link copies animation, so shapes driven directly by the Avatar Descriptor need a different setup. [Blink Controller](../components/blink-controller/) and [Advanced Visemes](../components/advanced-visemes/) can drive both meshes. Advanced Visemes approximates speech. For an exact match, merge the meshes in Blender.

## Save the prefab

Exit Play Mode. Drag the clothing root into the Project window to save a prefab, or save your changes to the existing prefab. Test a fresh instance on another copy of the base avatar before [adding an outfit selector](../guides/outfits/).
