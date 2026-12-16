---
title: Show or hide an accessory
description: Add a camera switch to the expressions menu and test it in Gesture Manager.
---

This switch lets you take a camera out for photos and put it away again from the **Props** menu. You can use the same setup for any accessory that’s already attached to your avatar and has its own GameObject.

## Pick the object

Select the camera in the Hierarchy. Uncheck the box beside its name at the top of the Inspector. If only the camera disappears, you’ve found the right object. Restore the checkbox before continuing.

[![Camera selected under Avatar in the Hierarchy](/img/guides/camera.png)](/img/guides/camera.png)

## Make a menu switch

1. Select the avatar root. Click **Add Component** at the bottom of the Inspector and search for `Toggle VRCFury`. Choose [Toggle](../../components/toggle/).
2. Enter `Props/Camera` in **Menu Path**. The slash puts the switch inside a submenu.

   [![Toggle with the menu path filled in and the Add Action button below it](/img/guides/empty.png)](/img/guides/empty.png)

3. Under **When toggle is enabled**, click **Add Action** and choose [Object Toggle](../../actions/object-toggle/).
4. Leave **Turn On** selected. Drag Camera from the Hierarchy into the field beside it.

[![Turn On targets the Camera object](/img/components/toggle.png)](/img/components/toggle.png)

## Test in Gesture Manager

With Gesture Manager installed, choose **Tools → Gesture Manager Emulator** once to add it to the scene. Enter Play Mode, select **GestureManager** in the Hierarchy and open **Expressions → Props** in its Inspector.

[![Camera switch in the Props submenu in Gesture Manager](/img/guides/props.png)](/img/guides/props.png)

Choose **Camera** to show the prop. Choose it again to put it away. If the [switch turns off but the camera stays visible](../../broken-wd/), check for a second animation that also controls Camera. Exit Play Mode before editing the toggle.
