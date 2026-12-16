---
title: "BlendShape Link"
description: "Make clothing follow the body’s shape sliders."
---

BlendShape Link keeps clothing in sync with the avatar’s body sliders. Both meshes need a shape for the same adjustment. The body supplies the weight and the clothing supplies its own matching shape.

The source is the **name of the GameObject** that holds the avatar’s body mesh. The clothing side takes one or more **Skinned Mesh Renderers**. VRCFury copies the starting weights and links animations that change them.

## Check the matches

**Debug Info** lists the pairs VRCFury found. If the body calls a shape `Waist` and the sweatshirt calls it `Slim`, open **Advanced Options**. Enter `Waist` under **Name on base** and `Slim` under **Name on linked**. Both meshes need their own blendshape.

By default, VRCFury checks for an exact match first. If that fails, it ignores spaces and capitalization when there’s only one match. Under **Advanced Options**, you can require exact names, exclude individual shapes, or turn off **Include all blendshapes from base** to link only the pairs you list.

For bones, see [Armature Link](../armature-link/). [Linking clothes](../../clothes/) shows how to use both components together.

[![Debug Info confirms that Waist on Body drives Slim on Sweatshirt](/img/components/blendshape-link-pairs.png)](/img/components/blendshape-link-pairs.png)

## Face accessories {#face-accessories}

For a mask, use the avatar’s face mesh as the base. Link each blink and mouth shape to its counterpart on the mask. With SDK Avatars 3.10.6 or later, VRCFury can also link [face tracking](../full-controller/#face-tracking) and convert matching built-in blendshape visemes and eyelids at build time. Leave the mask out of the face tracking mesh list. Bone-driven jaws and eyelids have no shape weights to copy.

## Example {#examples}

### Make a sweatshirt follow a waist slider

1. Check that both the body and the sweatshirt have a waist blendshape. In this example both are named `Waist`.
2. Add BlendShape Link to the sweatshirt prefab. Enter the body mesh object’s name, `Body`.
3. Drag the sweatshirt’s **Skinned Mesh Renderer** into **Skinned meshes to link**. Add a row for each additional piece that needs to follow the slider.

[![Debug Info lists Waist as a match between Body and Sweatshirt](/img/components/blendshape-link.png)](/img/components/blendshape-link.png)
