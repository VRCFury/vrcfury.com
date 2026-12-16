---
title: "Armature Link"
description: "Attach clothing to a skeleton or a prop to a bone."
---

Armature Link makes clothing and props follow the avatar’s bones. It merges matching bones in a rigged outfit, or attaches a single object to a bone such as the hand. The prefab stays together in the Hierarchy while you edit.

## What gets linked

**Link From** is the part of the prefab that moves. **Link To** is its destination on the avatar. The component can live on the prefab root even when **Link From** is several levels below it.

For clothing, the two fields usually refer to the same bone on different skeletons. With **Recursive** enabled, matching children move with their counterparts on the avatar. A rigid prop only needs a single attachment point.

## Advanced Options

### Search and Matching

**Add Fallback Link To** adds another destination to try if the first one cannot be found. Humanoid bone targets already have built-in fallbacks. Use **Add Offset Path** to target a child of a bone or object. For example, select Right Hand and enter `Grip` to attach to the hand’s Grip child.

#### Recursive

Link matching children down the hierarchy. A sleeve needs matching arm bones under the same parents. Leave it off to move a prop as one object.

#### Remove bone suffix/prefix

VRCFury can infer a suffix from the two root names. If the artist named bones `UpperArm_Jacket` and `LowerArm_Jacket`, enter `_Jacket` to ignore that text when matching.

### Transform Alignment

Choose whether to match the target’s position, rotation, and scale. If you already positioned a prop in the hand, keep its offsets so it stays in the grip.

When aligning scale, the multiplier applies to the avatar bone’s world scale. **Automatic Scale Multiplier** compares the two root scales. **Restrict multiplier to powers of 10** is useful for unit differences such as 1 versus 100. Turn off automatic scaling to enter your own multiplier.

[![Armature Link matches Hips_Jacket to Hips, ignores the _Jacket suffix on child bones and aligns scale only](/img/components/armature-link-alignment.png)](/img/components/armature-link-alignment.png)

### Super Advanced Options

#### Remove parent constraints from merged objects

Enabled by default. Old parent constraints can pull a merged object away from its new parent.

#### Force Merged Name

Set the first merged object’s name if another system looks for a specific path. Children can still be renamed.

Forcing a name can break offset animations and toggles on the merged object. Leave it blank unless a specific name is required.

#### Force world scale to 1,1,1

Sets the merged root’s world scale to one on each axis after linking.

## Debug info

Check the destination and unmatched bones. Extra skirt or strap bones usually belong only to the clothing and become new children. An unmatched upper arm is a reason to check names and hierarchy.

## Examples {#examples}

### Fit a jacket to the avatar

1. Add Armature Link to the jacket prefab. Expand both armatures in the Hierarchy.
2. Drag `Jacket/Armature/Hips` into **Link From**. Pick **Avatar Bone → Hips** under **Link To**. If the jacket’s skeleton starts at Spine, use Spine on both sides.
3. Check **Debug Info** for the arm bones. In Play Mode, raise an arm and watch whether the sleeve follows the elbow.

[![Link From uses the jacket’s Hips and Link To uses the avatar’s Hips](/img/components/armature-link.png)](/img/components/armature-link.png)

For body sliders, add [BlendShape Link](../blendshape-link/) too. The [clothing walkthrough](../../clothes/) shows how the two components work together.

### Attach a handheld prop

Position the prop in the hand. Use the prop itself as **Link From** and choose the hand as the target. Keep the position and rotation offsets so the prop stays in the grip. VRCFury updates animation paths when it moves objects.
