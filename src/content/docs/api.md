---
title: Writing a VRCFury add-on
description: Generate a controller, menu, and expression parameters in a Unity editor script and let VRCFury merge them.
---

The public C# API creates the same components you can add in the Inspector. If a prefab already contains the files you want to distribute, [Full Controller](../components/full-controller/) can include them without a script. A preprocessor is useful when you need to generate files for each avatar.

## Run before VRCFury {#step-1-create-a-vrc-avatar-preprocessor-hook-that-runs-before-vrcfury}

Implement `IVRCSDKPreprocessAvatarCallback` in an editor assembly. VRCFury runs at `-10000`, so a callback order of `-20000` runs first. Add a reference to `com.vrcfury.api` in your assembly definition.

## Generate temporary assets {#step-2-generate-temporary-assets-during-your-hook}

Create a new controller, expressions menu, and parameter asset during the callback. Save them in a temporary location. Leave the assets on the original Avatar Descriptor untouched.

## Merge your files {#step-3-instruct-vrcfury-to-merge-the-controller-for-you}

For a camera, pass the camera object on the build copy to `CreateFullController`. Clips can then use paths relative to the camera. The default playable layer is FX.

```csharp
var feature = com.vrcfury.api.FuryComponents.CreateFullController(cameraObject);
feature.AddController(controller);
feature.AddMenu(menu, "Props/Camera");
feature.AddParams(parameters);
```

VRCFury processes the new component later in the build. The same API offers `CreateArmatureLink`, `CreateToggle`, and `CreateSocket`.

## Full Controller options {#full-controller-options}

* `AddGlobalParam("Camera/Zoom")` keeps that name available to other controllers. The same [wildcards and exceptions](../components/full-controller/#global-parameters) work here.
* `AddPathRewrite("OldLens", "Lens")` redirects animation paths. `AddInjectedParam(sourceObject, sourceParam, targetParam)` connects a measurement from a component to a parameter in your controller.
* `AppendLocomotion()` keeps the avatar’s existing locomotion layers when you add your own.

With VRChat SDK Avatars 3.10.6 or later, the API also exposes [Face Tracking](../components/full-controller/#face-tracking). Pass a `SkinnedMeshRenderer` to `AddFaceTrackingRenderer`, then supply the SDK’s blendshape sets and parameter behaviours with `AddFaceTrackingBlendshapeSet` and `AddFaceTrackingBehavior`. If your add-on supports older SDKs, guard those calls with a version define for `com.vrchat.avatars` in your own assembly definition.

## Generate a toggle {#generate-toggle}

For a prop that just needs an on/off switch, you can skip creating the three assets above. This example uses the prop on the build copy.

```csharp
var toggle = com.vrcfury.api.FuryComponents.CreateToggle(cameraObject);
toggle.SetMenuPath("Props/Camera");
toggle.SetSaved();
toggle.GetActions().AddTurnOn(cameraObject);
```

## Why callback order matters {#warning-do-not-run-after-vrcfury}

A later callback can miss the merge. It also can’t assume the SDK is holding cloned assets. If VRCFury is disabled, editing the descriptor’s files could change the originals. The merge can also change parameter names and types.

## One-time installation {#alternative-method-installer}

A setup wizard can add the component directly to the editable prefab instead. Save its assets permanently. Users can remove the installer, but deleting those assets or the component will break the setup.
