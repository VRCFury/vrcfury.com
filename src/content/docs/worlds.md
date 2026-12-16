---
title: VRCFury for worlds
description: Connect Udon behaviours, configure SPS, and manage generated files in Unity.
---

The same [VRCFury package](../download/) works in avatar and world projects. In a VRChat world project with Udon, you can connect scene objects to prefabs, subscribe to Unity events, and read SPS measurements.

## UdonDI

UdonDI fills references when you enter Play Mode or build the world. A prefab can refer to a scene object without storing that reference in the prefab.

### How registration works

[Register Component](../components/udon-di-register/) makes every component on its GameObject available except editor-only components. Leave **Registered ID** blank for a single service. If two video players have separate access lists, give each list an ID.

### How injection works

[Inject Field](../components/udon-di-inject/) looks for the exact field name on Udon or UdonSharp behaviours on its GameObject. By default, the registered ID and field type must match. Choose **All Components of Type in Scene** to search the scene by type without registering each object. A GameObject field can receive the object itself. An array receives all matches.

Processing stops if the field is missing, there are no matches, or a single field has several matches.

### Example

1. Add **Register Component** to the object with the shared access list.
2. Add **Inject Field** to a video player prefab.
3. Enter the field name from the player script, such as `accessControl`. Use the same ID on both sides.
4. Enter Play Mode and check that two instances of the player reference the same access list.

## InjectUnityAction

An UdonSharp method can subscribe to a UnityEvent on another component on the same GameObject. Put this behaviour beside a Button.

```csharp
using com.vrcfury.udon.Attributes;
using UnityEngine;
using UdonSharp;

public class MyButtonHandler : UdonSharpBehaviour {
    [InjectUnityAction("onClick")]
    public void _OnClick() {
        Debug.Log("The button on this object was clicked!");
    }
}
```

VRCFury finds the exact event name `onClick` and adds a persistent call through `SendCustomEvent`. The method must return `void` and take no arguments.

## SPS for worlds

Create a [plug](../sps/plug/) or [socket](../sps/socket/) under **Tools → VRCFury → SPS**. Keep every parent of a world socket at a positive, uniform scale. VRCFury bakes the components and generated materials into the build copy.

Worlds support channels, guided paths, radius offset, and legacy compatibility. Use [Plug Udon Support](../components/sps-plug-udon-support/) or [Socket Udon Support](../components/sps-socket-udon-support/) to read measurements. Avatar menus, depth and radius action lists, and Change SPS Channels are unavailable in worlds.

## Udon Cleaner

This optional tool reduces changes to scenes and prefabs caused by generated Udon files. Back up the project before enabling **Tools → VRCFury → Settings → Enable Udon Cleaner (Alpha)**.

### Compatibility warning

:::caution
Packages exported with Udon Cleaner enabled require it in the receiving project too. Leave it off when distributing assets to people who might use the standard SDK setup.
:::

### What it changes

* Moves generated UdonSharp program assets and `SerializedUdonPrograms` into temporary storage.
* Clears generated `programSource` and `serializedProgramAsset` references and redundant prefab overrides before saving.
* Removes generated `DynamicMaterials` and `DynamicPrefabs` entries from the scene descriptor.
* Prevents some Udon editor hooks from rewriting unchanged scenes.

### Removing the cleaner

Turn off **Enable Udon Cleaner (Alpha)** before uninstalling VRCFury. Let Unity reload scripts and wait for the repair to finish. It restores the original program asset layout and repairs prefabs and scenes, including scenes that are closed.

## Automatic fixes

See [Automatic Fixes](../fixes/) for world editor patches.
