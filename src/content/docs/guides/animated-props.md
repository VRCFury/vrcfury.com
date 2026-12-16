---
title: Animate a lantern shutter
description: Record a hinged shutter opening and play it from the expressions menu.
---

The lantern stays in place while its shutter swings open. For this example the shutter needs its own object, with the pivot at the hinge. Try rotating it in Unity first, then undo the change. If it spins around its center, use an empty parent at the hinge and rotate that instead.

## Record the movement

1. With the shutter closed, add a [Toggle](../../components/toggle/) to the lantern. Use `Props/Lantern` for **Menu Path**. If you made the [glass switch](../materials/), use **+** on that toggle to have one button do both.
2. Add an [Animation Clip](../../actions/animation-clip/) action. Click **Record** beside the empty field and save the new clip as `Open Lantern.anim`.
3. On the recording copy, select the hinge. In the Animation window, add its **Transform → Rotation** property. Keep the first key at the closed angle.
4. Move the playhead forward half a second. Rotate the hinge to the open angle. Stop recording with the red record button in the Animation window.

[![Open Lantern assigned to the toggle](/img/actions/animation-clip.png)](/img/actions/animation-clip.png)

## Test the timing

Select the clip in the Project window and leave **Loop Time** off. In Play Mode, turn on **Props → Lantern**. The shutter should open once and stay open. Turning the switch off returns it to the closed pose.

If you want the shutter to swing shut over time, use [Enable Transition State](../../components/toggle/#enable-transition-state). Put the opening clip in the transition, keep the open pose in the on state, and reverse the transition on the way out.
