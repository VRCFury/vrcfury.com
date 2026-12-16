---
title: Put two prefabs in one submenu
description: Bring controls from two creators together without editing either prefab’s menu.
---

A camera comes with a **Props → Camera** switch. A lantern has its own **Lights → Lantern** switch. You want both under **Props** while keeping the two switches independent.

## Check the original menus

Install both prefabs according to their instructions. Here both are direct children of the avatar. Leave each prefab’s [Toggle](../../components/toggle/) or [Full Controller](../../components/full-controller/) in place.

[![Camera and Lantern under the same avatar](/img/guides/prefabs.png)](/img/guides/prefabs.png)

In Play Mode, [try each switch in Gesture Manager](../accessories/#test-in-gesture-manager). Note the exact menu names, including any spaces. Exit Play Mode.

## Move the lantern switch

1. Select the avatar root and add [Move or Rename Menu Item](../../components/move-menu-item/).
2. Set **From Path** to `Lights/Lantern`. Include the item name so other controls in Lights stay where they are.
3. Set **To Path** to `Props/Lantern`. The camera is already in Props, so it needs no changes.

[![Moving Lights/Lantern into Props](/img/guides/lantern.png)](/img/guides/lantern.png)

## Check both controls

Start Play Mode again. Open **Expressions → Props**, turn both items on, then turn just the camera off. The lantern should stay on.

[![Camera and Lantern together in Gesture Manager’s Props submenu](/img/guides/combined.png)](/img/guides/combined.png)

If the two buttons look alike, give one a different [menu icon](../../components/override-menu-icon/). To put the camera first, use [Reorder Menu Item](../../components/reorder-menu-item/) with `Props/Camera` at position `0`.

To add a submenu of your own, move both switches. For example, use `Gear/Camera` and `Gear/Lantern` as the two destination paths. VRCFury creates **Gear** for you.
