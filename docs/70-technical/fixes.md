---
description: Automatic fixes that VRCFury applies for common VRChat, Unity, and package issues
slug: /fixes
---

# Automatic Fixes

When VRCFury is present in a project, it applies several fixes to resolve common VRChat and Unity bugs.

## VRCSDK (Base)

* The VRCSDK spams the unity console with AmplitudeAPI errors if your network uses pihole or adguard
  * VRCFury hides these messages from the console, since they are non-actionable and clutter actual errors that the user is looking for
* The VRCSDK can show an outdated Unity version warning recommending Unity 2022.3
  * VRCFury hides that warning when Unity 2022.3 is the recommended version
* The VRCSDK can [lose track of the active upload after switching platforms](https://feedback.vrchat.com/sdk-bug-reports/p/multi-platform-build-does-not-set-vrc-sdkbuilderactivebuildtype-after-the-first) during a multi-platform build
  * VRCFury recognizes the later platform builds so upload-only steps still run
* Starting with VRCSDK 3.7.5, changing **Override Kaiser mipmapping** with Parallel Import enabled can [cause errors when the SDK reads its settings](https://feedback.vrchat.com/sdk-bug-reports/p/375-parallel-import-encounters-null-exception-following-migration-from-vrcsettin)
  * VRCFury lets Unity generate mipmaps normally in parallel import workers, where the SDK's override can't run. To use the override, disable Parallel Import and reimport the affected textures.
* Starting with VRCSDK 3.10.5, Unity can [repeatedly warn that it can't save `XRGeneralSettings.asset`](https://feedback.vrchat.com/sdk-bug-reports/p/vrcsdk-causes-repeated-xrgeneralsettingsasset-save-failure) because the SDK stores XR settings inside its protected package
  * VRCFury lets Unity save files in the SDK's `Editor/XR/` folder while keeping the rest of the package protected
* On Apple Silicon, Unity can repeatedly warn that it couldn't open `AudioPluginOculusSpatializer` because the VRCSDK includes an Intel-only version of the plugin.
  * When Unity runs natively on Apple Silicon, VRCFury sets the affected plugin's **Editor CPU** to `x86_64`. This keeps it available to Intel editors and leaves build settings unchanged.
  * You may still see the warning on the first import, before VRCFury can apply the fix.
* ~~The VRCSDK Control Panel [blocks switching tabs during Play Mode](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-the-vrcsdk-panel-doesnt-work-properly-in-play-mode)~~
  * ~~VRCFury keeps the tabs usable and shows **Exit Play Mode to Build** on the Builder tab when the SDK has no other build warning to show~~
  * ~~Fixed in [VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)~~
* ~~Having the VRCSDK in a project creates a useless folder called XR in the Assets root~~
  * ~~VRCFury automatically moves the Assets/XR folder into its own temporary package to keep your project clean~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~Some versions of the VRCSDK save assets for no useful reason during script reloads~~
  * ~~VRCFury removes that extra save step to reduce unnecessary scene and asset churn~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~Harmony 2.0.5 can fail to apply patches when Unity runs natively on Apple Silicon, preventing other VRCFury fixes from working.~~
  * ~~VRCFury patches Harmony 2.0.5 in older VRCSDK versions so Unity can run without Rosetta.~~
  * ~~Fixed in the [VRCSDK 3.11.0 beta for Unity 6](https://vrc-beta-docs.netlify.app/releases/release-3-11-0/#unity-6-support) with the update to Harmony 2.4.3.~~

## VRCSDK (Avatars)

* The VRCSDK incorrectly applies android validations while in windows mode if you select the android tab in the inspector of a texture asset
  * VRCFury automatically syncs this setting back to the proper value when the vrcsdk dialog loads and when a build begins
* The VRC avatar descriptor can wind up with duplicate FX layers if you change the rig to generic and back to humanoid
  * VRCFury repairs the descriptor by restoring the proper FX and Action layer assignments
* The VRCSDK fails with a cryptic error message when menu icons are too large
  * VRCFury detects this condition and shows a useful error message with the icon paths
* Contact receiver debug values in the VRCSDK inspector do not update during play mode unless something triggers a repaint, such as hovering over the inspector
  * VRCFury keeps those values updating while the receiver inspector is open in play mode
* Edits in several VRCSDK inspectors can revert after reopening Unity, even if you saved the project. [VRChat bug report](https://feedback.vrchat.com/sdk-bug-reports/p/vrc-animator-tracking-control-does-not-save-and-reverts-on-unity-restart)
  * VRCFury makes Unity save edits to Animator Tracking Control, Animator Locomotion Control, Temporary Pose Space, and Avatar Station settings. It also preserves parameters added through the Expression Parameters inspector.
* The VRCSDK adds unwanted Undo entries when it synchronizes Gesture and FX layer masks while opening an avatar descriptor or finishing a build
  * VRCFury applies these automatic mask updates without recording them in the Undo history
* The VRCSDK switches back to the Authentication tab every time you reload scripts
  * VRCFury automatically switches the VRCSDK to the Builder tab if you are already logged in when scripts reload
* [Avatar colliders can be unset or set to incorrect transforms](https://feedback.vrchat.com/sdk-bug-reports/p/avatar-auto-collider-transforms-are-not-updated-before-an-upload) if the rig is modified and then the VRCSDK collider section is not viewed afterward
  * VRCFury forces the VRCSDK to recalculate collider transforms at the beginning of each build
* The built-in [`ScaleFactor` parameter can be wrong for other players](https://feedback.vrchat.com/bug-reports/p/scalefactor-is-not-synchronized-to-late-joiners-or-existing-players-in-newly-joi) when an avatar joins an instance
  * VRCFury measures the avatar's live scale for features that need it
* The VRCSDK fails upload if textures do not have `Streaming Mip-Maps` enabled
  * VRCFury automatically clones textures and enables `Streaming Mip-Maps` on them when needed
* The VRCSDK fails upload if menu icons are too large or uncompressed
  * VRCFury automatically clones menu icons and resizes or compresses them to fit VRCSDK limits
* The VRCSDK can incorrectly reject valid menu icons because it checks default texture import settings instead of the active platform overrides
  * VRCFury clones affected icons so validation uses their actual size and compression, without changing the original textures or unnecessarily reducing quality
* The VRCSDK fails upload if audio clips do not have `Load in Background` checked
  * VRCFury automatically clones those clips and enables the setting when needed
* Non-mobile materials can still get pulled into a Quest/mobile upload if they are referenced by animations
  * VRCFury removes those materials from mobile builds so they are not included in the upload bundle
* Some Unity constraints on avatars need to be upgraded to VRC Constraints for VRChat to use them correctly
  * VRCFury automatically upgrades them during upload
  * In the rare situation that this breaks things, it can be disabled in `Tools > VRCFury > Settings`
* Certain particle system settings cause VRChat to disable avatars for `Security Checks`
  * VRCFury automatically corrects those settings before upload
* `VRCAnimatorPlayAudio` clips are still included in Android builds even though they cannot play there
  * VRCFury removes those behaviours from mobile builds to save upload space
* VRChat Expression Parameters sync across platforms by order and type rather than by name
  * VRCFury aligns mobile parameter order to the last desktop upload of the same blueprint ID, fills missing entries with placeholders, and disables sync on mobile-only extras with a warning
* Expression menu items with an invalid type show up as `Button` in the editor, but break in game and in tools
  * VRCFury converts invalid menu item types to `Button` to match what the editor shows
* VRChat does not support Animator Override Controllers
  * VRCFury automatically flattens Animator Override Controllers on your descriptor, making them compatible with VRChat.
* VRChat throws away parameters in game if there are more than 256 unique params, even if they are not network synced
  * VRCFury detects this condition and shows a useful error message
* VRChat [throws away contacts in game if you have more than 256 total](https://feedback.vrchat.com/sdk-bug-reports/p/avatar-contact-hard-limit-is-not-documented-or-sdk-enforced)
  * As of VRCSDK 3.7.5, the Control Panel checks this limit using a separate total that includes Local Only contacts. VRCFury also checks after its build steps have generated contacts.
* VRChat IK and OSC will crash if you have two parameters with the same name, except one has underscores where the other has spaces
  * VRCFury automatically renames parameters conflicting in this way
* VRChat IK and OSC will crash if you have a parameter containing the text `[]`
  * VRCFury automatically renames parameters conflicting in this way
* VRChat ignores Animator Tracking Control behaviors that run too soon after the avatar is loaded
  * VRCFury buffers all tracking control changes and repeats them several times as the avatar is loaded
* Params in the FX controller with invalid parameter types [break synchronization of the mirror clone](https://feedback.vrchat.com/bug-reports/p/invalid-parameter-type-within-a-controller-breaks-mirror-clone-and-spams-output)
  * VRCFury automatically removes all controller parameters with invalid types
* Physbones not marked as Animated targeting humanoid bones completely break full-body animations, even if they are set to Ignore multi-child mode
  * VRCFury automatically marks all physbones targeting humanoid bones as animated
* The expressions menu can fail to appear in-game if your avatar is missing an Animator or a valid avatar rig
  * VRCFury adds a generic rig during the build when needed and suppresses the SDK's missing Animator error when VRCFury will supply the Animator
* ~~VRCSDK contacts do not properly distinguish between "Self" and "Others" when testing in editor play mode~~
  * ~~VRCFury automatically adjusts avatar contacts in play mode to make "Self" and "Others" work properly~~
  * ~~Fixed in VRCSDK 3.10.4~~
* ~~[Contacts and PhysBones can make entering play mode slow on avatars with many Animator parameters](https://feedback.vrchat.com/sdk-bug-reports/p/animparameteraccessavatarsdk-can-add-multiple-seconds-to-avatar-play-mode-entry)~~
  * ~~VRCFury avoids the SDK's repeated copying of the entire parameter list while setting up each parameter~~
  * ~~Fixed in VRCSDK 3.11.0-beta.1~~
* ~~[Material contacts in editor play mode can give multiple avatars the same player ID, confusing shaders about which avatar a contact belongs to](https://feedback.vrchat.com/sdk-bug-reports/p/material-contacts-playerid-collision-is-very-likely-in-editor-play-mode)~~
  * ~~VRCFury assigns each avatar's contacts a unique positive player ID so they remain separate from other avatars and detached contacts~~
  * ~~Fixed in VRCSDK 3.11.0-beta.1~~
* ~~[Dynamics and contacts stop working](https://feedback.vrchat.com/sdk-bug-reports/p/376-dynamics-only-work-the-first-time-you-enter-play-mode) after the first time you enter play mode in VRCSDK 3.7.6~~
  * ~~VRCFury patches the VRCSDK to fix this bug~~
  * ~~Fixed in VRCSDK 3.8.0~~
* ~~The [VRCSDK dialog box crashes](https://feedback.vrchat.com/sdk-bug-reports/p/vrcsdk-panel-crashes-if-you-dont-own-the-blueprint-id-for-the-selected-avatar) when you don't own the blueprint ID currently set in the Pipeline Manager~~
  * ~~VRCFury patches this VRCSDK bug~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~The VRCSDK [opens an empty Animator window that cannot be closed](https://feedback.vrchat.com/sdk-bug-reports/p/parameter-driver-editor-sometimes-causes-broken-animator-windows) if scripts reload while viewing a Parameter Driver~~
  * ~~VRCFury patches this issue to not occur~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~The VRCSDK spams the console with "Animator is not playing an AnimatorController" before the animator loads if your avatar contains contacts~~
  * ~~VRCFury patches this issue to not occur~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~Because of a Unity editor bug, VRCSDK's AnimatorPlayAudioEditor can throw an exception after scripts reload if the editor was previously used on a behaviour that has since been deleted~~
  * ~~VRCFury patches this editor path to return safely instead of throwing~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~Some versions of the VRCSDK [break the testing of contacts in play mode](https://feedback.vrchat.com/sdk-bug-reports/p/race-condition-in-contactmanager-often-crashes-contacts-in-the-editor)~~
  * ~~VRCFury patches the VRCSDK to resolve this issue~~
  * ~~Fixed in VRCSDK 3.7.6~~
* ~~A bug in the VRCSDK [prints an error message related to "stopwatch"](https://feedback.vrchat.com/sdk-bug-reports/p/contactmanager-throws-an-npe-because-stopwatch-may-not-exist) when using play mode for the first time after scripts reload~~
  * ~~VRCFury patches the VRCSDK to fix this bug~~
  * ~~Fixed in VRCSDK 3.7.6~~
* ~~The VRCSDK collider editor automatically reverts custom collider transforms any time you look at the component~~
  * ~~VRCFury prevents this from happening when in play mode, so custom collider transforms will appear properly while testing~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~The VRCSDK collider editor doesn't mirror offsets properly if the avatar is not at `x=0`~~
  * ~~VRCFury patches the mirroring logic so colliders mirror properly across the avatar origin~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~In Unity Play Mode with older SDKs, [overlapping contacts can stop reporting](https://feedback.vrchat.com/bug-reports/p/overlapping-on-load-receivers-are-still-broken) when a receiver is disabled and reenabled in the same frame~~
  * ~~VRCFury restores existing overlaps on SDK versions before 3.11.0-beta.1~~
  * ~~Fixed by [VRChat 2026.4.2 open beta, build 1952](https://docs.vrchat.com/docs/vrchat-202642-open-beta)~~
* ~~The VRCSDK [counts contacts on objects tagged `EditorOnly` or on their children](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-performance-rank-improperly-includes-editoronly-dontsaveinbuild-c), even though those objects are removed from the uploaded avatar~~
  * ~~VRCFury excludes those contacts from both the avatar's performance rank and the contact upload limit~~
  * ~~Fixed in [VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)~~
* ~~A contact receiver enabled during Play Mode can [trigger an `IndexOutOfRangeException` before it is ready](https://feedback.vrchat.com/open-beta/p/sdk-3110-beta1-indexoutofrangeexception-thrown-when-reload-domain-is-disabled)~~
  * ~~VRCFury delays the receiver's first update until the SDK has registered it~~
  * ~~Fixed in [VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)~~
* ~~On Unity 6, PhysBones and constraints can [flood the Console with `Adding null Transform to TransformAccessArray` warnings](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-physbones-flood-play-mode-console-with-adding-null-transform-to-t)~~
  * ~~VRCFury prevents these warnings when the SDK is setting up empty slots~~
  * ~~Fixed in [VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)~~
* ~~Opening an Expression Parameters asset in Unity 6 can [reset custom bit widths and signedness](https://feedback.vrchat.com/unity-6-sdk/p/u6sdk-3110-truncated-unsigned-parameters-arent-saved)~~
  * ~~VRCFury preserves those settings when the inspector loads~~
  * ~~Fixed in [VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)~~
* ~~The VRCSDK can [prompt you to import TextMesh Pro Essentials in avatar projects](https://feedback.vrchat.com/unity-6-sdk/p/avatar-6-template-immediately-opens-tmp-importer-prompt)~~
  * ~~VRCFury skips the automatic import prompt~~
  * ~~Fixed in [VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)~~
* ~~Removing an avatar can [cause the VRCSDK avatar dropdown to throw an error](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-removed-descriptors-can-cause-vrcsdk-panel-to-crash-until-reloade)~~
  * ~~VRCFury keeps the dropdown usable and labels removed entries **(Missing Avatar)** until the SDK refreshes the list~~
  * ~~Fixed in [VRCSDK 3.11.0-beta.3](https://vrc-beta-docs.netlify.app/releases/release-3-11-0/#fixes--changes-in-3110-beta3)~~

## VRCSDK (Worlds)

* VRCFury can invoke VRCSDK build callbacks while testing, even though no upload is taking place
  * VRCFury skips upload-only product ID and scene network ID assignment unless an actual upload is in progress
* [`Assets/Create/U# Script` can fail](https://feedback.vrchat.com/sdk-bug-reports/p/assets-create-u-script-still-fails-if-destination-file-is-outside-project-root) if you save into a package outside the project root
  * VRCFury patches the save path handling so script creation still works
  * [Original report](https://feedback.vrchat.com/sdk-bug-reports/p/assets-create-u-script-fails-if-destination-file-is-outside-project-root)
* ClientSim and related world tooling can spam the console with non-actionable errors
  * VRCFury suppresses the known noise so real errors are easier to see
* ~~The first draw of a UdonSharp inspector can [clip the component below it](https://feedback.vrchat.com/sdk-bug-reports/p/udonsharp-components-eat-the-body-of-the-component-beneath-them-on-first-view)~~
  * ~~VRCFury patches the inspector so it lays out correctly the first time~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~World projects can spam `Value cannot be null` errors during certain serialization and reload edge cases~~
  * ~~VRCFury suppresses this non-actionable error noise~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~[`UdonBehaviour.OnDisable` can run during play mode teardown](https://feedback.vrchat.com/sdk-bug-reports/p/udon-behaviours-shouldnt-run-ondisable-in-the-editor-when-play-mode-is-exiting) when the scene is already half unloaded~~
  * ~~VRCFury blocks that broken teardown path to avoid follow-on errors~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~["Build & Reload" can leave the SDK world build flag unset](https://feedback.vrchat.com/sdk-bug-reports/p/vrc-sdkbuilderactivebuildtype-remains-unset-during-build-and-reload-for-worlds) on supported SDK versions~~
  * ~~VRCFury patches the build flow so world testing and build state stay in sync~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~[ClientSim persistence can try to save multiple times in parallel](https://feedback.vrchat.com/sdk-bug-reports/p/clientsimplayerobjectstorage-throws-an-error-if-persistence-updates-happen-too-f)~~
  * ~~VRCFury gates those saves so they do not race each other~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~[`ClientSimNetworkingUtilities` can break when domain reload is disabled](https://feedback.vrchat.com/sdk-bug-reports/p/clientsim-crashes-in-some-cases-when-play-mode-domain-reloading-is-disabled)~~
  * ~~VRCFury resets that state so play mode remains usable~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~[ClientSim can delete `EditorOnly` objects too early when scene reload is disabled](https://feedback.vrchat.com/sdk-bug-reports/p/editoronly-objects-are-deleted-too-early-by-clientsim-when-you-use-play-mode-opt)~~
  * ~~VRCFury delays that cleanup so testing behaves correctly~~
  * ~~Fixed in VRCSDK 3.10.5~~
* ~~UdonSharp upgrades can trigger repeated asset imports and slow down large projects~~
  * ~~VRCFury batches asset imports during those upgrades~~
  * ~~Fixed in VRCSDK 3.10.5~~

## Mono

* On Windows, Mono can throw a string conversion error when a Unity project path contains characters that the system's non-UTF-8 locale encodes differently from UTF-8. The error can occur when a tool reads the name of an assembly loaded at runtime, such as one created by Harmony. [Mono issue #20968](https://github.com/mono/mono/issues/20968)
  * This can prevent the VRCSDK Builder from opening. Other Unity editor tools and plugins that read assembly names can fail the same way. [VRChat SDK bug report](https://feedback.vrchat.com/sdk-bug-reports/p/string-conversion-errors-from-runtimeassemblygetcodebase-with-japanese-locale-an)
  * This issue still exists in Unity 6.
  * VRCFury catches the error so those tools can continue.

## Unity (Editor)

* VRCFury removes the built-in unity "Toggle", "Dropdown" and "Toggle Group" components from the Add Component menu, as they are not usable
  during avatar creation, and cause confusion when creating an avatar Toggle.
* Users accidentally hide console errors and then complain that there are no script errors when checking
  * VRCFury ensures the Error logging level is enabled in the unity console whenever scripts are reloaded
* Users accidentally go into pause mode forever and then complain that Gesture Manager does not work properly
  * VRCFury ensures pause mode and "Error Pause" are both disabled when scripts are reloaded
* Reloading scripts in the editor breaks things if you are in play mode
  * VRCFury automatically changes unity's "Compilation During Play" setting to "Recompile After Finished Playing" if it is set to "Recompile And Continue Playing"
* Unity can segfault during the avatar build if certain methods are called after using the VRCSDK's custom thumbnail camera
  * VRCFury unsets the unity main camera before executing to prevent this issue
* Unity can invoke expensive material property drawers while VRCFury reads or writes material properties during a build
  * VRCFury suppresses those drawers for its build-time operations, avoiding unnecessary work and slowdowns
* Asset postprocessors can perform expensive or unwanted work when VRCFury writes transient generated build assets
  * VRCFury skips asset postprocessors for those generated asset writes
* Unity Animator Controller editors spam the console with "Invalid Layer Index" and shows incorrect layer weight and parameter values while viewing an avatar controlled by a controller mixer (Gesture Manager or av3emu)
  * VRCFury patches the animator controller editor to work properly with controller mixers
* When Unity highlights an asset in the Project window, the highlight can be hidden behind another tab
  * VRCFury brings the Project window forward when an asset is highlighted and the Project window is in the background
* Unity leaves an extra pixel at the bottom of collapsed component headers in the Inspector
  * VRCFury removes that extra space while keeping the border on expanded headers
* Double-clicking an animation clip in an Animator state can leave the Animation window on the previous clip, especially when the clip is embedded in a controller
  * VRCFury opens the selected clip in the Animation window when you double-click a state, its Motion field, or a clip node in a blend tree
* Unity's blend tree graph editor becomes extremely slow when viewing large trees
  * VRCFury patches Unity to resolve many of its blend tree graph editor slow-downs
* Unity throws a NullReferenceException in "UnityEditor.Graphs.Edge.WakeUp" when reloading scripts if an empty animator has been open recently
  * VRCFury fixes this unity bug and prevents the error
* Unity reloads all scripts and scenes when entering play mode
  * VRCFury automatically disables play mode domain reload and scene reload, which greatly speeds up entering play mode, and is (at this point) compatible with basically all unity plugins
* Unity's "Mesh Data Optimization" takes FOREVER during avatar uploads, and is not a required process
  * Mesh data optimization removes unused UV channels from meshes if it determines the UVs are unused by all attached shaders
  * The duration of this process scales with the number and complexity of shaders used. Since poiyomi creates a unique shader for each material, this complexity grows extremely fast.
  * Unused UV channels are already quite rare (why would a model have them if they are not used?), and an entire UV channel is only half the size of one single blendshape.
  * VRCFury automatically disables this optimizer to massively speed up avatar builds
* Dragging a controller state, by even a single pixel, while previewing a controller in play mode, immediately disables the animator and breaks gesture manager
  * VRCFury prevents you from dragging controller states while previewing them in live-link
* Unity's controller layer list scrolls all the way to the top any time you move or delete a layer
  * VRCFury patches this issue
* Unity can show **Missing Script** on VRCFury components even after scripts compile successfully.
  * VRCFury reimports the affected scripts and reloads them. If Unity still can't match a script to its class, VRCFury requests a clean recompile.
* In Unity 6, a skinned mesh can disappear from view after Unity imports a mesh that VRCFury generated during a build.
  * VRCFury reassigns the mesh to its renderer after import so Unity displays it again.
* ~~Unity 6000.0.67f1 can log a `kDontSaveInEditor` assertion when displaying many distinct characters, such as Japanese kanji, in the Inspector~~
  * ~~VRCFury prevents Unity from trying to save temporary font textures while still letting the editor display those characters~~
  * ~~Confirmed fixed in Unity 6000.0.80f1~~
* ~~Unity 2019 does not properly apply changes from nested prefabs when those changes are made externally (for example, using version management) until the outer prefab is reimported~~
  * ~~VRCFury automatically recursively triggers unity to reimport prefabs in inside-out order prior to loading their vrcfury components~~
  * ~~This bug is resolved in Unity 2022~~

## Unity (Avatars)

* Transition times for muscle animations are ignored by unity when placed on layer 0 of an animator
  * VRCFury inserts an empty base layer when this issue is detected
* Assets that were used in an animator previously, but the layer was deleted, are still included in the upload bundle
  * VRCFury corrects this by walking all controllers and building a new copy containing only the layers and states that are actually used
* Controller layers that are empty still take processing time in game
  * VRCFury automatically removes layers that are guaranteed to be empty and have no side-effects
* Animations that target invalid objects still take processing time
  * VRCFury automatically removes animation properties that are guaranteed to be invalid (targeting an object that does not exist)
* States in an additive layer marked as WD off can cause blendshape values to multiply by 3x, and cause unrelated transforms to move continuously
  * VRCFury removes the additive controller that VRChat adds by default (unused by virtually everyone)
  * VRCFury automatically marks all additive states as WD on (only if you opt into Fix Write Defaults)
* States marked as WD off containing a direct blendtree can cause unrelated animations in the controller to break
  * VRCFury automatically marks all direct blendtrees as WD on (only if you opt into Fix Write Defaults)
* Controller states and blendtree children with a "None" (missing) animation can break transforms and other animations in avatars using WD off
  * VRCFury automatically replaces missing animations with an empty 1-second clip in these scenarios
* Unity "claims" transforms and muscles for the lowest controller that has them unmasked, even if they are not actively being animated
  * This is a common issue between an avatar's Gesture and FX layers, because when users have no mask in FX, it "claims" all transforms,
    breaking any transforms that are attempted in Gesture.
  * VRCFury solves this issue by moving all non-muscle animations from Gesture into the top of FX, ensuring they continue working as they did previously.
  * Applying a mask to all FX layers (as recommended in other guides) is not a foolproof solution, as masking layers is impossible in some
    scenarios ([read more about it here](/technical/wd#broken-properties-in-masked-layers)).
* Using WD off in a controller state that is placed in a layer at or below a state with WD on causes unity to break all animations in the controller
  * VRCFury detects this scenario and offers the option to solve it automatically by aligning the WD of each setting.
  * Additive layers and direct blendtrees are excluded from this rule, and must always be WD on (as described above).
* MMD worlds do not work properly for avatars using WD off, disable the Gesture controller, and (in some songs) disable FX layer 1 and 2
  * VRCFury automatically resolves all of these issues (only if you opt into VRCFury MMD Compatibility)
* When you delete an int controller parameter and recreate it as a bool, all controller transitions using that parameter will say "True", even though internally they are broken and will never transition.
  * VRCFury automatically corrects these transitions to work if the bool is true, as indicated by the editor.
* When you delete or change the type of a parameter, but have conditions expecting the old type, attempting to use the controller will cause unity to abort the controller entirely, breaking the avatar in the editor and in game
  * VRCFury automatically removes these transitions, as they are never valid
* When you delete a float parameter and recreate it as an int, unity will internally respect the old float thresholds even though the editor displays them as floored
  * VRCFury automatically updates the internal thresholds to reflect the value displayed in the editor
* If one of the controllers on the avatar descriptor is set to "None", unity animation states temporarily reset in between frames, causing Audio Sources to restart every frame
  * VRCFury automatically replaces "None" controllers with an empty replacement
* Animator Tracking Control behaviors from various unrelated plugins can break MMD dances
  * VRCFury buffers all tracking control changes and triggers them only once the avatar is not in an MMD station
* Avatars with WD on will incorrectly always select the default value of material properties from the first material slot, even if that material doesn't have the property.
  * Strangely, this issue only happens in-game and is not reproducible in the editor
  * VRCFury resolves this issue by detecting these cases and forcefully records the default state in a top defaults layer, even if WD is on.
* Because of the way stereo cameras work in VR, objects with small bounding boxes can disappear when still in view, even if the bounding box is technically correct.
  * VRCFury automatically increases the bounds of all renderers to fill the existing overall bounds of the avatar.
  * Renderers using lights are left untouched (DPS/TPS/SPS).
  * The bounds are not increased if they will impact the avatar's overall bounds, ensuring the performance rank will not be affected.

## Unity (Package Importer)
* Importing Poiyomi or the VRCSDK from an avatar package when they are already installed breaks the project for users who do not know to exclude them from the import
  * VRCFury prevents Poiyomi or VRCSDK asset files from being imported if they are already detected in the project.

## AudioLink

* AudioLink in the editor does not automatically attach to newly-created renderers after entering play mode.
  * VRCFury reinitializes all AudioLink components in the scene after an avatar's preprocessor hooks have run.

## Av3Emulator

* Av3Emulator's older 200 ms sync default can make compressed expression parameters behave differently on remote clones than they do in VRChat
  * VRCFury changes the older default to 100 ms to match VRChat's usual fast sync rate
  * [Av3Emulator pull request #233](https://github.com/lyuma/Av3Emulator/pull/233)
* ~~Av3Emulator does not forward advanced contact receiver outputs to its Animator controllers, leaving features that use sender position, scale, or velocity without updated values~~
  * ~~VRCFury connects those outputs to Av3Emulator so they work during Play Mode testing~~
  * ~~Fixed in [Av3Emulator 3.5.0](https://github.com/lyuma/Av3Emulator/releases/tag/v3.5.0)~~

## Gesture Manager

* Gesture Manager does not forward advanced contact receiver outputs to its Animator controllers, leaving features that use sender position, scale, or velocity without updated values
  * VRCFury connects those outputs on builds without native support
  * [Gesture Manager pull request #108](https://github.com/BlackStartx/VRC-Gesture-Manager/pull/108)
* ~~Gesture Manager overrides the SDK's player IDs on some dynamics components, which can break how those components distinguish between Self and Others~~
  * ~~VRCFury prevents Gesture Manager from overriding the SDK's player IDs~~
  * ~~Fixed in [Gesture Manager 3.10.0](https://github.com/BlackStartx/VRC-Gesture-Manager/releases/tag/v3.10.0)~~

## CommonTXL / Texel

* If CommonTXL / Texel packages are present, some scripts still target `VRCPlayerApi[100]` and break on newer SDK layouts
  * VRCFury patches those references to `VRCPlayerApi[200]`

## Bakery

* If Bakery is present, its editor integration can misbehave with Unity Play Mode Options
  * VRCFury patches it so fast play mode remains usable

## PCSS Shader

* PCSS shader (available on Booth) contains a pass that fails to compile (as of 2026)
  * When used by SPS, VRCFury automatically patches the shader to compile properly.

## Poiyomi

* Poiyomi locks down all materials when preprocessor hooks run without an actual upload, including in play mode in versions before 9
  * VRCFury only allows Poiyomi's material-locking callbacks to run during an actual upload.
* Thry's Auto Anchor can overwrite VRCFury's Anchor Override Fix when an avatar is uploaded
  * VRCFury skips Thry's Auto Anchor for avatars using Anchor Override Fix.
* Thry can rebuild its preset cache after VRCFury creates generated material assets without running asset postprocessors
  * VRCFury registers those material GUIDs with Thry's known-material cache when saving generated assets.

## lilToon

* lilToon can lock down materials when VRCFury invokes build callbacks without an actual upload
  * VRCFury only allows lilToon's material-locking callback to run during an actual upload.
