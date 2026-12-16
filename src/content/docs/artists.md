---
title: "VRCFury for Artists"
---

## How can VRCFury be useful to artists distributing their own prefabs?

You can think of VRCFury as a list of automatic installation instructions that are executed while a user is uploading their avatar. This can involve adding layers to their controllers, adding to their menu, creating parameters, linking clothing to the user's avatar bones, and more.

Additionally, since these changes are only made on the temporary upload copy -- VRCFury is 100% non-destrutive -- it's totally reversible. If the user removes your prefab (and thus your VRCFury "instructions"), their next upload will be as if it was never there.

The most common way to distribute a VRCFury-enabled prop is to make a standard unity prefab, containing both your prop, and a VRCFury component describing how it should be installed.

Here are a few common things that artists can do using VRCFury in their prefab:

## Merge in a custom controller / menu / parameters

If your prefab comes with its own controller, menu, and list of parameters, you can tell VRCFury to put these on the user's avatar automatically. Simply add a [VRCFury | Full Controller](../components/full-controller/) component to your prefab, and give it a reference to your controller, menu, and parameter files.

This comes with a couple additional benefits:
1. Your animation clip keys will be automatically rewritten if the user opts to name your prefab object something different.
2. Your parameters are automatically namespaced so they have no chance of colliding with parameters on the user's avatar (or even other instances of your same prefab).
3. Your controller can be written with WD on or off. VRCF will automatically adjust the states to match the WD selection of the avatar.
4. You can define smoothed parameters in the Advanced Options section, which will smooth the parameters as the `?` describes

## Link your asset to the user's armature

If you are making a clothing prefab that contains an armature matching the one in a user's avatar (the bones are named the same), you can add a [VRCFury | Armature Link](../components/armature-link/) component to your prefab. After setting it up according to the [Linking Clothes](../clothes/) tutorial, this will automatically rewrite the skinned meshes (clothes) in your prefab so that they are instead weighted to the avatar's matching bones. This saves on bone count, is simpler to install, and is even more performant than having the user "drag and drop" all the bones onto the avatar by hand.

Even more importantly, since VRCFury is 100% non-destructive, the user can just delete your clothes prefab, and there will be no clothing "bones" left all over the place.


## Reparent an object to a specific bone on the avatar

Armature Link can be used to attach nearly anything to an avatar, including props, accessories, constraint targets and more.

If your prop depends on some attachment to a specific avatar bone, you can do so using the VRCFury `Armature Link` feature. This feature will cause the object you specify to be automatically parented to the bone you request. In some cases (fingers), you can specify fallback bones in the Advanced Settings in case the avatar doesn't contain the bone that was your first choice.

## Create a menu toggle for something in your prefab without even making a controller

If you put a [VRCFury | Toggle](../components/toggle/) component in your prefab, it'll be added to the user's menu automatically at the menu path that you specify. You can toggle various things, including Objects, Blendshapes, or even arbitrary animation clips and other [actions](../actions/)

## Apply a property or delete an object when the avatar is uploaded

Sometimes, users may do something which unexpectedly breaks your prop. For instance, they may "deactivate" the main object to temporarily hide it in the editor, while your animations only expect an inner child object to normally be deactivated. Using a [VRCFury | Apply During Upload](../components/other/#apply-during-upload) component, you can correct these issues for the user, forcefully applying certain properties during upload.\
In some rare cases, you might want to delete a given object during upload. This can be done using a [VRCFury | Delete During Upload](../components/other/#delete-during-upload) component

## Editor gizmos

Sometimes, you may want a user to drag a hidden object, such as a constraint target or particle emitter, into a specific spot on their avatar. Without an indicator, it may be difficult for users to align these objects properly. If you add a [VRCFury | Gizmo](../components/other/#gizmo) component to the object, you can create a custom editor gizmo on the object, to assist the user with custom text, an arrow, or wireframe sphere.

## Test what VRCFury is going to do

To check how VRCFury is going apply your changes to the avatar, simply go into unity's play mode and test using Gesture Manager. The changes will be applied to the play mode avatar object automatically and your changes should be visible.

## Allow users to install using VRCFury OR manually

VRCFury doesn't have to be a full investment. If you'd like to make VRCFury *optional*, you can simply build a separate prefab for it. Put your own prop prefab within the new VRCFury prefab as a child, then put your VRCFury component on the new prefab's root object.

## Learn more about VRCFury components

For info about all the different available components, check out [Components](../components/)
