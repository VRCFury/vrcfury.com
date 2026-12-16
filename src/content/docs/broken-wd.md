---
title: Toggles that won’t turn off
---

If a switch turns off in the menu but the prop stays visible, check whether another animation controls the same object. If several unrelated switches stick, the avatar may mix Write Defaults On and Off.

## Check the avatar root

1. Select the object with the VRC Avatar Descriptor and find [Fix Write Defaults](../components/fix-write-defaults/).
2. If the mode is **Disabled**, **change it to Auto**. VRCFury saves **Disabled** when you choose **Skip and stop asking** during a build.
3. Start a new Play Mode session. Switch the prop on and off twice, then try another expression while it’s on.

[![Fix Write Defaults in the Inspector](/img/components/fix-write-defaults.png)](/img/components/fix-write-defaults.png)

If only one prop still sticks, check whether its off state animates the intended object. For controller authors, [Write Defaults in Unity](../technical/wd/) shows how another layer can block a reset.
