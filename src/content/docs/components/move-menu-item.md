---
title: "Move or Rename Menu Item"
description: "Move, rename, or remove a control or submenu."
---

Move or Rename Menu Item changes where a control or submenu appears in the expressions menu. It can reorganize controls from several prefabs without editing their original menu assets.

The control keeps its original action and parameters. To change only its position within the same folder, see [Reorder Menu Item](../reorder-menu-item/).

## Menu paths

On the avatar root, **From Path** identifies the item in the combined menu. **Select** lists existing items. A path entered by hand can also refer to a control created during the build by a [Toggle](../toggle/) or [Full Controller](../full-controller/).

**To Path** is the new location, including the name. Changing the last part renames the item. Changing the folder moves it. An empty destination removes it from the menu.

## Example {#examples}

### Move and rename a camera {#move-and-rename-a-camera}

1. Enter `Props/Camera` in **From Path**.
2. Enter `Tools/Photo Camera` in **To Path**.
3. Open **Tools** in the expressions menu. **Photo Camera** runs the same action as the original control.

[![Moving Props/Camera to Tools/Photo Camera](/img/components/move-menu-item.png)](/img/components/move-menu-item.png)

To move the entire Props submenu under Tools, use `Props` and `Tools/Props` instead.
