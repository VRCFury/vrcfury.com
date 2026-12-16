---
title: "Gestures"
description: "Play expressions or animations with hand signs."
---

Gestures plays expressions or animations in response to hand signs. One sign can move several parts of the face together, and different signs can control the eyes and mouth independently.

## Hand signs and actions

Each row pairs a hand sign with a list of [actions](../../actions/). **Combo** requires both hands to match their assigned signs at the same time.

For two expressions you can use separately or together, see [Set up hand gestures](../../guides/gestures/). To pause gesture controls for a photo, use [Disable Hand Controls](../../actions/disable-hand-controls/).

The **+** inside a row adds another action to that sign. The **+** below the list creates a separate gesture.

## Options

### Customize Transition Time

The usual blend takes 0.1 seconds. Increase it for a slower expression change.

### Gesture Lock {#add-gesture-lock-toggle-to-menu}

Enter a menu path such as `Expressions/Smile` to hold the expression after you relax your hand.

A lock turns on that row’s expression regardless of your current hand sign. Give two rows in the same component the same lock path to hold both with one menu item. Exclusive tags still apply.

### Enable Exclusive Tags

Give Smile and Frown the same tag, such as `mouth`. If both gestures match, the one higher in the list wins. Separate multiple tags with commas. Gesture tags are independent of [Toggle tags](../toggle/#exclusive-tags).

### Use gesture weight (fist only)

With **Fist** selected, the harder you squeeze the trigger or grip, the stronger the effect. Here, a light squeeze gives the avatar a slight smile. A full squeeze sets `Smile` to `100`.

For a clip, the grip controls playback position. When both hands provide a weight, the stronger grip wins. Weighted rows use a 0.05 second transition even if you set a custom duration.

[![Right fist controls the strength of Smile with a gesture lock under Expressions/Smile](/img/components/gestures-weight.png)](/img/components/gestures-weight.png)

## Example {#examples}

### Smile with a peace sign

1. Add an entry to Gestures and choose **Right** and **Victory**.
2. Add a [BlendShape action](../../actions/blendshape/). Drag the face renderer into **Renderer**, then use **Search** to find the smile shape.
3. Set the value to `100` for a full smile. Lower it for a subtler expression.

[![Right-hand Victory sets Smile on Body to 100](/img/components/gestures.png)](/img/components/gestures.png)

If the base avatar also reacts to the same sign, see [Remove Built-in Hand Gestures](../remove-hand-gestures/). For a closed-eye expression, add [Disable Blinking](../../actions/disable-blinking/).
