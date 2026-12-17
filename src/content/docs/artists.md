---
title: Distributing prefabs
---

## What goes in the prefab? {#how-can-vrcfury-be-useful-to-artists-distributing-their-own-prefabs}

Keep the prop and its VRCFury components together on one prefab. VRCFury applies the setup to a temporary copy of the avatar during upload. Removing the prefab removes its changes on the next build.

<span id="merge-in-a-custom-controller--menu--parameters"></span>

## Include a controller and menu

[Full Controller](../components/full-controller/) merges an existing controller, menu, and parameter file. Record clips relative to the prefab so users can rename it. VRCFury gives parameters private names by default, which lets two instances work independently. Mark only intentionally shared parameters as global.

The [camera prefab walkthrough](../guides/controllers/) covers a zoom control from the clip path to the exported package. If the zoom jumps, try **Smooth Parameters**. Check [Write Defaults](../components/fix-write-defaults/) when testing on another avatar.

## Fit clothing {#link-your-asset-to-the-users-armature}

[Armature Link](../components/armature-link/) matches the garment’s bones to the avatar when it builds. [Make a clothing prefab](../clothes/) also covers body sliders and mismatched rotations.

## Attach a prop to a bone {#reparent-an-object-to-a-specific-bone-on-the-avatar}

For a handheld prop, link its grip to the hand with Armature Link. If you attach it to a finger, choose a fallback bone for avatars without that finger.

## Add a switch {#create-a-menu-toggle-for-something-in-your-prefab-without-even-making-a-controller}

A [Toggle](../components/toggle/) on the prefab can switch a child object, change a material, or run an animation. Use a path such as `Props/Lantern` to keep related controls together.

## Set the starting state {#apply-a-property-or-delete-an-object-when-the-avatar-is-uploaded}

If the prop needs an active parent to play its animations, use [Apply During Upload](../components/apply-during-upload/) to enable the parent. Use [Delete During Upload](../components/delete-during-upload/) for a placement guide that belongs only in the editor.

## Editor gizmos

A [Gizmo](../components/gizmo/) can mark an invisible constraint target or show the direction of a particle emitter. Label the point the user should move.

## Test a fresh instance {#test-what-vrcfury-is-going-to-do}

Place the saved prefab on a clean avatar. Enter Play Mode with Gesture Manager, try each control, then remove the prefab outside Play Mode and check that the original avatar still works.

## Offer manual installation {#allow-users-to-install-using-vrcfury-or-manually}

Keep the manual version as a separate prefab. Nest it inside a second prefab with VRCFury components on the outer root. Label the two versions so buyers know to install only one.

You can use the [VRCFury logos and icons](../branding/) on your product page to show which version uses VRCFury.

## More components {#learn-more-about-vrcfury-components}

Browse [components](../components/) by purpose or [actions](../actions/) by what they change.
