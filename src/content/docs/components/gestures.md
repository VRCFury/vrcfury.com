---
title: "Gestures"
description: Create animations based on hand gestures
---

> Create animations based on hand gestures

This is the one-stop shop for adding hand gestures to your avatar! For each gesture, choose
which hand is used for the gesture, and which hand sign needs to be acted. If
you select COMBO, the gesture will only activate if you do the given gesture on both hands
simultaneously. Add any [action](../../actions/)(s) that your gesture should activate, like a Blendshape, Animation clip or Disable Blinking, which is useful when making a 'Closed Eyes' or 'Blink' gesture.


## Options

### Customize Transition Time

By default, gestures will blend for 0.1 seconds. You can adjust this with this option.

### Add 'Gesture Lock' toggle to menu

Set a menu path here, and an item will be created in your expression menu at the given path. The
menu item will allow you to easily lock the gesture "on" without having to hold the hand sign.

### Enable Exclusive Tags

If multiple gestures contain the same Exclusive Tag, only one can be active at a time. For instance,
if you have a Sad and an Angry gesture, you could give them both the same tag, and the system will
prevent them from being active simultaneously. If there is a conflict, the highest gesture in the list takes priority. A gesture
can have multiple Exclusive Tags separated by commas.
:::note
Exclusive Tags do not sync between VRCFury Gestures and Toggles
:::

### Use gesture weight (fist only)

Uses the GestureWeight parameter to animate the action(s) gradually, similar to how a [Slider Toggle](../toggle/#use-slider-wheel) drives an action. GestureWeight is based on how far you depressed either the trigger or grip button on your controller, depending on model.
Note that you can only use this with the Fist gesture.
