---
title: Common questions
description: Solutions for Unity errors, missing dependencies and failed VRChat uploads.
---

## Installing packages

<details id="vrcfury-doesnt-show-up-or-install-or-update">
<summary>VRCFury is missing from Unity after installation</summary>

Adding the repository makes VRCFury available to install. In **VRChat Creator Companion**, open **Manage Project** for the project you actually have open in Unity. If the VRCFury row still has a plus button, click it. In ALCOM, check the package list for that project.

[![The plus button beside VRCFury in Creator Companion](/img/vcc-manage.png)](/img/vcc-manage.png)

If the package is missing from the list, [add the repository](../download/). If it’s installed but the menu is missing, [check the Console](../script-errors/).

</details>

<details id="missing-script">
<summary>My prefab has a missing script</summary>

Before removing anything, check the creator’s list of required packages. If the missing script belongs to VRCFury, [check for compilation errors](../script-errors/).

On older avatars, missing scripts on ears, tails or skirts may be Dynamic Bones. If the creator confirms that, back up the project, import the [Dynamic Bones stub](https://github.com/VRLabs/Dynamic-Bones-Stub/releases/tag/v1.0.0), select the avatar root and choose **VRChat SDK → Utilities → Convert DynamicBones to PhysBones**.

</details>

<details id="poiyomi-is-broken">
<summary>Errors mention _PoiyomiShaders or “No overload for method”</summary>

If the file path points to _PoiyomiShaders/Scripts, update Poiyomi through its [package repository](https://poiyomi.github.io/vpm/). Wait for Unity to finish compiling before checking VRCFury again.

</details>

## Building and uploading

<details id="preprocess-callback-failed">
<summary>Preprocess Callback Failed</summary>

The SDK reports this after an earlier error stops the build. Check the VRCFury popup or scroll up in the Console to the first red error before `VRCSDKPreprocessAvatarCallback`. That message usually names the asset or script that failed.

</details>

<details id="extra-field-cant-be-serialized">
<summary>Extra field can’t be serialized</summary>

Unity may still have an older version of a script loaded. [Check compilation and rebuild the script cache](../script-errors/) before saving the prefab.

</details>

<details id="failed-to-create-state-behaviour">
<summary>Failed to create state behaviour</summary>

Check the [Unity Console](../script-errors/) for an earlier compiler error. Unity needs the behaviour’s script to load before it can create the Animator state.

</details>

<details id="the-type-or-namespace-name-androidexternaltoolssettings-does-not-exist-in-the-namespace-unityeditorandroid-are-you-missing-an-assembly-reference">
<summary id="android">UnityEditor.Android is missing AndroidExternalToolsSettings</summary>

If you just installed Android Build Support, close and restart Unity before switching to Android again.

</details>

## In VRChat

<details id="toggles-or-other-properties-stick-or-do-not-work-at-all">
<summary>The switch turns off but my prop stays visible</summary>

Check whether another animation controls that object. If several unrelated toggles stick, [check Write Defaults on the avatar root](../broken-wd/).

</details>

<details id="blendshapes-are-clamped-from-0-to-100">
<summary>Blendshapes stop at 0 or 100</summary>

VRChat clamps blendshapes to 0–100. To preview the same range, enable **Clamp BlendShapes (Deprecated)** in Unity’s Player settings. SDK 3.5.1 and later enable it automatically.

</details>

## Older projects

<details id="2019-vrm">
<summary>‘Client’ does not contain a definition for ‘Resolve’</summary>

Unity 2019 projects can run into this with VRChat Package Resolver Tool 0.1.27 or later. Update Creator Companion first. Upgrade the project to Unity 2022 through Creator Companion or use Resolver 0.1.26 if you must keep Unity 2019.

</details>

<details id="errors-caused-by-really-old-vrcfury-installs">
<summary>Tarball package [com.vrcfury.installer] cannot be found</summary>

Very old installers can also report `Ambiguous match found` or `VRCFury encountered an error while installing`. Back up the project and close Unity first.

1. Remove the old VRCFury entries from `Packages/manifest.json`. Check the commas between entries.
2. If the error persists, look under `Assets` for an old copy of VRCFury or VRCFury Installer. Remove only the old installation.
3. If necessary, [reinstall VRCFury](../download/) in the project.

</details>
