---
title: "World Drop"
description: "Leave a prop in place as you walk away."
---

World Drop holds an object in place in the world while you move away. When the action ends, the object follows your avatar again.

While the object is dropped, VRCFury disables constraints on the selected object. If part of the prop still needs to move, put that part and its constraint on a child. Older prefabs may use the retired [Droppable component](../../components/droppable/).

## Example

Put a lantern under the hand bone. Turn on the [toggle](../../components/toggle/) to leave it on a table and turn it off to bring it back to your hand.

[![World Drop in the Unity Inspector](/img/actions/world-drop.png)](/img/actions/world-drop.png)
