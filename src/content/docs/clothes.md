---
title: "Linking Clothes"
---

There are two steps to link clothes to an avatar using VRCFury:
1. Linking the armature, and
1. Linking the blendshapes (optional)

## A. Linking the Armature

Linking the clothing armature "attaches" the clothes to your avatar's bones. Beware that this can only work if the clothes are specifically designed for your avatar. The clothes should have their own armature with bone names matching the ones on your avatar.

1. Drag the clothing prefab onto your avatar's main object. Usually this prefab is part of the package provided from your clothing artist. The filename will vary, but usually it will be a .prefab or sometimes a .fbx file in the main folder provided for the clothing.

![image](/img/linking-clothes/230131953-9111baff-001c-4242-b681-130e49824e9f.png)

>>

2. Click on the prefab you dragged in, and find the inspector on the right side.

![image](/img/linking-clothes/230132154-146568b7-87ce-446b-887a-d1798dbfc02e.png)

![image](/img/linking-clothes/230132215-9b69760b-b4fa-404c-b091-dff886929c76.png)

3. Click "Add Component", and add a `VRCFury | Armature Link` component.

![image](/img/linking-clothes/230132323-fa7422c1-f883-4d3c-b498-ad100bf0a617.png)

4. Find the root bone of your clothing's armature (in most cases this is Hips), and drag it into the armature link `Link From (Prop / Clothing)` box. (Note, if the main clothing bone isn't the hips, you may need to adjust the `Link To` dropdown to match!)

![image](/img/linking-clothes/230132683-8d76bb60-4de3-4b24-bc05-fc53b145f98b.png)

![image](/img/linking-clothes/230132775-ecb27869-a61f-4f0f-82e3-7dcdc01d6b5b.png)

5. You're done! The clothes should now be properly attached to your avatar when you upload or go into play mode. In rare circumstances, some clothing may require changes in the Advanced Settings section of Armature Link. Join the VRCFury discord if you have questions.

### Warning about mis-matched rigs

If the clothes were designed for your avatar but created using an improper base rig, they may appear to **shrink, expand, or flip upside down**.
This can happen if the clothes were incorrectly exported with bone rotations that didn't match the avatar's bones.
If the clothes look proper in the editor when not in play mode, you can usually fix this by going into the Armature Link **Advanced Options** section, and unchecking `Align Rotation`.
This should be avoided when designing new clothes, since it prevents clothes from applying to avatars that are posed in the editor.

## B. Linking the Blendshapes (optional)

If the clothing has Blendshapes with the same names as the ones on the avatar's body, you can link them automatically.

1. Add a `VRCFury | Blendshape Link` component below the Armature Link component you made earlier.

![image](/img/linking-clothes/230133123-1c50e6c3-80e4-4240-b0c2-ddc1702c711f.png)

2. In the `Name of skinned mesh object on avatar` box, type the name of the main body renderer on the avatar. This is often called `Body` or similar.

![image](/img/linking-clothes/230133360-6ce020fd-f479-4ec2-929b-614635d69234.png)

![image](/img/linking-clothes/230133401-4ab09f83-1597-470d-855f-d40e4ed56909.png)

3. Click the plus on `Skinned meshes to link`, and drag in the renderer/mesh object from your clothes. Usually this is the child object inside the clothing prefab that IS NOT the armature. If the clothing prefab contains multiple renderers, you can add them all.

![image](/img/linking-clothes/230133576-b00cdb08-c061-428c-aa4f-29651c46b5be.png)

![image](/img/linking-clothes/230133626-e9c6f7b1-3419-4c22-836f-33fd0cecfe61.png)


:::note
If your clothes have blendshape names that differ from the base, eg. spelled differently or prefixed, open the **Advanced Options** section and enter the blendshape name on the base and linked mesh.

![image](/img/linking-clothes/Screenshot-2024-02-22-023049.png)
:::

4. The debug info box will show the blendshapes which are linked. If you linked additional blendshapes, verify that they appear here.

### Warning about Visemes and Blink blendshapes

Blendshapes driven by VRChat directly, like Visemes or Blinking, are special and cannot be linked by Blendshape Link as they are not driven through animations.

If you need to link these Blendshapes, either merge the meshes using an app like blender, or use an [Advanced Visemes](../components/other/#advanced-visemes) or [Blink Controller](../components/other/#blink-controller) component.
Note: Advanced Visemes are created using a simplified estimation of VRChat's visemes. They may appear more "jerky" or "robotic." If you are attaching an item directly to the face,
where perfect sync with the face mesh is important, your only real option is to either merge in blender, or live with jerky visemes and use Advanced Visemes for both the base mesh and the addon (disabling visemes in the VRC avatar descriptor entirely).
