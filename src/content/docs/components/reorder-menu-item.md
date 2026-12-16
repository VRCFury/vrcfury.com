---
title: "Reorder Menu Item"
description: "Put a frequently used control first in its folder."
---

Reorder Menu Item changes the position of a control inside its current folder. A frequently used control can appear on the first page even if its prefab normally puts it last.

[Move or Rename Menu Item](../move-menu-item/) handles moves between folders.

## Position numbers

The **Menu Path** on the avatar root identifies the control. **New Position** counts clockwise from the upper right.

* `0` puts the control first.
* `1` puts it second.
* `999` puts it last, even if more controls are added later.
* `-1` puts it just before the last item.

## Example {#examples}

### Put Camera first in Tools

1. Add Reorder Menu Item to the avatar root and select `Tools/Camera`.
2. Set **New Position** to `0`. Open Tools and look for Camera in the upper right. Positions count clockwise from there.

[![Moving Tools/Camera to position zero](/img/components/reorder-menu-item.png)](/img/components/reorder-menu-item.png)
