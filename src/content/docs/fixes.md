---
title: Automatic Fixes
description: How VRCFury addresses bugs in Unity, the VRChat SDK and other tools.
---

VRCFury works around bugs in the editor and during avatar builds. Expand **Resolved issues** under each tool to see which versions fixed older bugs.

## VRCSDK (Base)

* Privacy filters such as Pi-hole or AdGuard can block AmplitudeAPI. VRCFury hides the repeated analytics errors in the Console.
* VRCFury hides the outdated Unity version warning when the SDK recommends Unity 2022.3.
* The SDK can lose track of an upload when switching platforms. VRCFury keeps upload-only steps running for each platform. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/multi-platform-build-does-not-set-vrc-sdkbuilderactivebuildtype-after-the-first)
* Since SDK 3.7.5, changing **Override Kaiser mipmapping** with **Parallel Import** enabled can cause texture import errors or leave textures using the old settings. VRCFury saves your changes before the SDK reimports textures. Import workers use the SDK’s DPID filter when enabled and fall back to Unity’s mipmaps if they can’t run compute shaders. Reimport any affected Kaiser textures once after updating VRCFury. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/375-parallel-import-encounters-null-exception-following-migration-from-vrcsettin)
* Since SDK 3.10.5, saving XRGeneralSettings.asset can fail repeatedly. VRCFury allows saves inside the SDK’s `Editor/XR/` folder and keeps the rest of the package protected. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/vrcsdk-causes-repeated-xrgeneralsettingsasset-save-failure)
* On Apple Silicon, the SDK’s Intel-only `AudioPluginOculusSpatializer` can fail to load. VRCFury sets its Editor CPU to x86_64 without changing build settings. The first import may still warn.

<details>
<summary>Resolved issues (4)</summary>

* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** The SDK blocked tab changes in Play Mode. VRCFury kept the tabs usable and displayed **Exit Play Mode to Build** when no other warning took priority. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-the-vrcsdk-panel-doesnt-work-properly-in-play-mode)~~
* ~~**VRCSDK 3.10.5** VRCFury moved the SDK’s generated Assets/XR folder into a temporary package.~~
* ~~**VRCSDK 3.10.5** VRCFury skipped an unnecessary SDK asset save during script reloads.~~
* ~~**[VRCSDK 3.11.0 beta for Unity 6](https://vrc-beta-docs.netlify.app/releases/release-3-11-0/#unity-6-support) (Harmony 2.4.3)** VRCFury patched Harmony 2.0.5 so editor fixes worked on Apple Silicon without Rosetta.~~

</details>

## VRCSDK (Avatars)

* Selecting Android in a texture Inspector can trigger Android validation on Windows. VRCFury restores the active platform when the SDK panel opens and when a build starts.
* Switching a rig from Humanoid to Generic and back can duplicate FX. VRCFury restores the FX and Action assignments on the descriptor.
* When icon size causes a build error, the message includes the paths to the affected menu icons.
* Contact Receiver debug values refresh during Play Mode even when the mouse stays outside the Inspector.
* Unity can lose saved edits to Animator Tracking Control, Animator Locomotion Control, Temporary Pose Space, and Avatar Station. VRCFury marks these edits for saving, including entries added in Expression Parameters. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/vrc-animator-tracking-control-does-not-save-and-reverts-on-unity-restart)
* Automatic Gesture and FX mask updates no longer fill the Undo history when opening the descriptor or finishing a build.
* After a script reload, signed-in users return to Builder instead of Authentication.
* After rig changes, the SDK may keep outdated collider transforms. VRCFury recalculates them at build time even if the collider Inspector was never opened. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/avatar-auto-collider-transforms-are-not-updated-before-an-upload)
* Other players may initially receive an incorrect `ScaleFactor`. Features that need the scale measure it directly. [Bug report](https://feedback.vrchat.com/bug-reports/p/scalefactor-is-not-synchronized-to-late-joiners-or-existing-players-in-newly-joi)
* VRCFury enables **Streaming Mip-Maps** on copies of textures that need it for upload.
* Oversized or uncompressed menu icons are resized or compressed on copies for upload.
* The SDK can ignore platform overrides when checking icons. VRCFury supplies copies with the actual platform size and compression to avoid needless quality loss.
* VRCFury enables **Load in Background** on copies of audio clips that require it.
* VRCFury removes references to desktop-only materials from animations in mobile builds.
* VRCFury converts Unity constraints to VRC Constraints at upload. You can disable conversion under **Tools → VRCFury → Settings**.
* VRCFury corrects particle settings that would trigger VRChat’s **Security Checks** and disable the avatar.
* Mobile builds omit `VRCAnimatorPlayAudio` behaviours and the clips they would otherwise include despite Android playback restrictions.
* For order-based sync, VRCFury matches the last desktop upload for the same blueprint ID, fills gaps, and warns when disabling sync on mobile-only parameters.
* Invalid menu control types become **Button**, matching the Inspector preview.
* Animator Override Controllers on the descriptor are flattened into regular controllers for VRChat.
* VRCFury reports more than 256 unique parameters, including unsynced ones that count toward the in-game limit.
* VRCFury checks the 256-contact limit after generating contacts. Since SDK 3.7.5 the Control Panel also counts Local Only contacts toward this limit. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/avatar-contact-hard-limit-is-not-documented-or-sdk-enforced)
* VRCFury renames parameters that differ only by spaces and underscores to prevent IK and OSC conflicts.
* VRCFury renames parameters containing `[]` to prevent IK and OSC failures.
* VRChat can miss early Animator Tracking Control changes. VRCFury repeats them while the avatar loads.
* Invalid FX parameter types can break mirror synchronization. VRCFury removes parameters with invalid types. [Bug report](https://feedback.vrchat.com/bug-reports/p/invalid-parameter-type-within-a-controller-breaks-mirror-clone-and-spams-output)
* PhysBones targeting humanoid bones are marked **Is Animated** to keep full-body animations working, even in Ignore multi-child mode.
* A missing Animator or rig can hide the expressions menu. VRCFury supplies a generic rig when necessary and suppresses the SDK error only when it will add the Animator.

<details>
<summary>Resolved issues (19)</summary>

* ~~**VRCSDK 3.10.4** Play Mode confused self contacts with contacts from other avatars.~~
* ~~**VRCSDK 3.11.0-beta.1** Contacts and PhysBones slowed Play Mode startup on avatars with many Animator parameters. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/animparameteraccessavatarsdk-can-add-multiple-seconds-to-avatar-play-mode-entry)~~
* ~~**VRCSDK 3.11.0-beta.1** Material contacts gave different avatars the same player ID in Play Mode. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/material-contacts-playerid-collision-is-very-likely-in-editor-play-mode)~~
* ~~**VRCSDK 3.8.0** Dynamics and contacts stopped working after the first Play Mode session in SDK 3.7.6. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/376-dynamics-only-work-the-first-time-you-enter-play-mode)~~
* ~~**VRCSDK 3.10.5** The SDK panel crashed when someone else owned the assigned blueprint ID. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/vrcsdk-panel-crashes-if-you-dont-own-the-blueprint-id-for-the-selected-avatar)~~
* ~~**VRCSDK 3.10.5** Reloading scripts while viewing a Parameter Driver opened an empty Animator window that could not be closed. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/parameter-driver-editor-sometimes-causes-broken-animator-windows)~~
* ~~**VRCSDK 3.10.5** Contacts triggered repeated "Animator is not playing an AnimatorController" messages before the Animator loaded.~~
* ~~**VRCSDK 3.10.5** AnimatorPlayAudioEditor could throw an exception after a script reload.~~
* ~~**VRCSDK 3.7.6** A ContactManager race condition broke contact testing in Play Mode. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/race-condition-in-contactmanager-often-crashes-contacts-in-the-editor)~~
* ~~**VRCSDK 3.7.6** Entering Play Mode after a script reload could trigger a stopwatch error. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/contactmanager-throws-an-npe-because-stopwatch-may-not-exist)~~
* ~~**VRCSDK 3.10.5** Viewing the collider editor reset custom collider transforms.~~
* ~~**VRCSDK 3.10.5** Collider offsets mirrored incorrectly when the avatar was away from X = 0.~~
* ~~**[VRChat 2026.4.2 open beta, build 1952](https://docs.vrchat.com/docs/vrchat-202642-open-beta)** Overlapping contacts could stop reporting after being disabled and re-enabled. [Bug report](https://feedback.vrchat.com/bug-reports/p/overlapping-on-load-receivers-are-still-broken)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** The SDK counted contacts under EditorOnly objects toward the performance rank. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-performance-rank-improperly-includes-editoronly-dontsaveinbuild-c)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** Enabling a receiver during Play Mode could cause an IndexOutOfRangeException before initialization. [Bug report](https://feedback.vrchat.com/open-beta/p/sdk-3110-beta1-indexoutofrangeexception-thrown-when-reload-domain-is-disabled)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** PhysBones and constraints could flood the Unity 6 Console with "Adding null Transform to TransformAccessArray". [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-physbones-flood-play-mode-console-with-adding-null-transform-to-t)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** Opening Expression Parameters in Unity 6 could reset bit widths and signedness. [Bug report](https://feedback.vrchat.com/unity-6-sdk/p/u6sdk-3110-truncated-unsigned-parameters-arent-saved)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** The SDK prompted avatar creators to import TextMesh Pro Essentials. [Bug report](https://feedback.vrchat.com/unity-6-sdk/p/avatar-6-template-immediately-opens-tmp-importer-prompt)~~
* ~~**[VRCSDK 3.11.0-beta.3](https://vrc-beta-docs.netlify.app/releases/release-3-11-0/#fixes--changes-in-3110-beta3)** Deleting an avatar could break the SDK Control Panel’s avatar selector. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-removed-descriptors-can-cause-vrcsdk-panel-to-crash-until-reloade)~~

</details>

## VRCSDK (Worlds)

* While testing, VRCFury skips upload-only product ID and scene network ID assignments.
* VRCFury corrects the save path so Assets/Create/U# Script works in packages outside the project root. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/assets-create-u-script-still-fails-if-destination-file-is-outside-project-root) [Original report](https://feedback.vrchat.com/sdk-bug-reports/p/assets-create-u-script-fails-if-destination-file-is-outside-project-root)
* VRCFury hides known, repetitive errors from ClientSim and related world tools.

<details>
<summary>Resolved issues (8)</summary>

* ~~**VRCSDK 3.10.5** Opening a UdonSharp Inspector clipped the next component. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/udonsharp-components-eat-the-body-of-the-component-beneath-them-on-first-view)~~
* ~~**VRCSDK 3.10.5** Serialization and reloads could trigger repeated "Value cannot be null" errors.~~
* ~~**VRCSDK 3.10.5** UdonBehaviour.OnDisable could run during Play Mode teardown. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/udon-behaviours-shouldnt-run-ondisable-in-the-editor-when-play-mode-is-exiting)~~
* ~~**VRCSDK 3.10.5** Build & Reload could leave the world build flag unset. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/vrc-sdkbuilderactivebuildtype-remains-unset-during-build-and-reload-for-worlds)~~
* ~~**VRCSDK 3.10.5** ClientSim could try to save persistent data several times at once. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/clientsimplayerobjectstorage-throws-an-error-if-persistence-updates-happen-too-f)~~
* ~~**VRCSDK 3.10.5** ClientSimNetworkingUtilities could break with domain reload disabled. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/clientsim-crashes-in-some-cases-when-play-mode-domain-reloading-is-disabled)~~
* ~~**VRCSDK 3.10.5** ClientSim could delete EditorOnly objects too early with scene reload disabled. [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/editoronly-objects-are-deleted-too-early-by-clientsim-when-you-use-play-mode-opt)~~
* ~~**VRCSDK 3.10.5** UdonSharp upgrades repeatedly reimported assets.~~

</details>

## Mono

* On Windows, Mono can fail to convert characters in a project path when reading a dynamic assembly name. This can stop the SDK Builder and other tools from opening, even in Unity 6. VRCFury catches the conversion error. [Mono issue #20968](https://github.com/mono/mono/issues/20968) [Bug report](https://feedback.vrchat.com/sdk-bug-reports/p/string-conversion-errors-from-runtimeassemblygetcodebase-with-japanese-locale-an)

## Unity (Editor)

* VRCFury hides Unity UI’s Toggle, Dropdown and Toggle Group in Add Component to avoid confusion with avatar toggles.
* After scripts reload, VRCFury turns Console error visibility back on.
* VRCFury clears Pause and Error Pause after a script reload so Gesture Manager can run.
* If Unity would recompile scripts and continue playing, VRCFury changes it to recompile after Play Mode ends.
* VRCFury clears the main camera before running to prevent a crash after using the SDK thumbnail camera.
* During builds VRCFury skips expensive material property drawers.
* VRCFury skips asset postprocessors when writing temporary build assets.
* VRCFury fixes "Invalid Layer Index" errors and incorrect weights and parameters in the Animator with controller mixers.
* When Unity highlights an asset, VRCFury brings the Project tab forward if hidden.
* VRCFury removes a spare pixel below collapsed Inspector headers.
* Double-clicking a state, its Motion field or a blend tree clip opens the right clip in the Animation window, including sub-assets.
* VRCFury speeds up the graph editor for large blend trees.
* VRCFury prevents a UnityEditor.Graphs.Edge.WakeUp exception when scripts reload with an empty Animator open.
* VRCFury disables domain and scene reloads to speed up entering Play Mode.
* VRCFury skips Mesh Data Optimization, which can spend much of the build checking shaders for unused UV channels.
* VRCFury prevents dragging states during a live preview, which would disconnect the preview.
* Moving or deleting a layer keeps the controller list at its current scroll position.
* If Missing Script persists after compilation, VRCFury reimports affected scripts and requests a clean recompile if needed.
* In Unity 6, VRCFury reassigns generated meshes after import so skinned meshes stay visible.

<details>
<summary>Resolved issues (2)</summary>

* ~~**Unity 6000.0.80f1** Unity 6000.0.67f1 could log a kDontSaveInEditor assertion when showing many distinct characters, such as kanji.~~
* ~~**Unity 2022** Unity 2019 missed external changes to nested prefabs.~~

</details>

## Unity (Avatars)

* VRCFury adds an empty base layer when Unity would ignore muscle transition times on layer 0.
* VRCFury rebuilds controllers from the layers and states in use so deleted layers don’t leave assets in the upload.
* VRCFury removes empty layers that have no side effects.
* VRCFury removes animation bindings that target nonexistent objects.
* VRCFury removes the default Additive controller. Fix Write Defaults enables WD on additive states to prevent tripled blendshape values and unexpected transform changes.
* Fix Write Defaults enables WD on direct blend trees to prevent interference with other animations.
* Where missing motions would break animations, VRCFury substitutes an empty one-second clip.
* VRCFury moves non-muscle animations from Gesture to the top of FX so FX cannot claim their transforms and block them. [Mask limitations](../technical/wd/#broken-properties-in-masked-layers)
* When mixed Write Defaults settings prevent animations from resetting, VRCFury offers to align them, with exceptions for additive layers and direct blend trees.
* MMD Compatibility accommodates worlds that disable Gesture or FX layers and avatars using WD Off.
* When an Int is recreated as a Bool, VRCFury fixes affected transitions to test for true as shown in the editor.
* VRCFury removes transitions invalidated by deleted parameters or changes to parameter types.
* When a Float is recreated as an Int, VRCFury matches the stored thresholds to the integers shown in the editor.
* VRCFury replaces unassigned controllers with empty ones to prevent animation resets between frames.
* VRCFury holds Animator Tracking Control changes until the avatar leaves the MMD station.
* In game, WD On can use the first material slot’s defaults for other slots. VRCFury records the correct values.
* To prevent meshes disappearing in VR, VRCFury expands renderer bounds within the avatar’s existing bounds. It skips renderers that rely on lights, including DPS, TPS and SPS.

## Unity (Package Importer)

* VRCFury blocks duplicate copies of Poiyomi and the SDK when importing avatar packages.

## AudioLink

* VRCFury reinitializes AudioLink after avatar preprocessing so it picks up renderers created in Play Mode.

## Av3Emulator

* VRCFury changes the old 200 ms sync default to 100 ms so remote clones more closely match VRChat when testing compressed parameters. [Av3Emulator pull request #233](https://github.com/lyuma/Av3Emulator/pull/233)

<details>
<summary>Resolved issues (1)</summary>

* ~~**[Av3Emulator 3.5.0](https://github.com/lyuma/Av3Emulator/releases/tag/v3.5.0)** Advanced contact receiver outputs did not reach the Animator.~~

</details>

## Gesture Manager

* VRCFury forwards advanced contact receiver outputs to the Animator on versions without native support. [Gesture Manager pull request #108](https://github.com/BlackStartx/VRC-Gesture-Manager/pull/108)

<details>
<summary>Resolved issues (1)</summary>

* ~~**[Gesture Manager 3.10.0](https://github.com/BlackStartx/VRC-Gesture-Manager/releases/tag/v3.10.0)** Gesture Manager overrode SDK player IDs, interfering with self and other detection.~~

</details>

## CommonTXL / Texel

* VRCFury updates VRCPlayerApi arrays from 100 to 200 entries for newer SDKs.

## Bakery

* VRCFury keeps Bakery’s editor integration working with fast Play Mode.

## PCSS Shader

* SPS patches a shader pass that would otherwise fail to compile.

## Poiyomi

* VRCFury lets Poiyomi lock materials only during an actual upload.
* VRCFury skips Thry’s Auto Anchor on avatars using Anchor Override Fix.
* VRCFury registers generated materials with Thry so it can avoid rebuilding the preset cache.

## lilToon

* VRCFury lets lilToon lock materials only during an actual upload.
