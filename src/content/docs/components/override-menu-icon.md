---
title: "Override Menu Icon"
description: "Replace the image on an existing menu item."
---

Override Menu Icon gives an existing control a different image. It’s useful when a prefab’s icon clashes with the rest of your menu or two controls look alike.

**Menu Path** identifies the control by its full path, including submenus. **Icon** takes a texture from the Project window. The control keeps its name and action.

A new [Toggle](../toggle/#set-custom-menu-icon) has its own icon setting. [Override Menu Settings](../override-menu-settings/) changes the button that opens the next page.

## Example {#examples}

### Replace a camera icon

1. Click **Select** to pick the control, or enter its full menu path. For a camera inside Tools, use `Tools/Camera`.
2. Drag the replacement texture from the Project window into **Icon**.
3. Open Tools in the expressions menu to check the icon at menu size. If there’s another Camera at the top level, its icon stays the same.

[![Select the menu path, then drop the texture into Icon](/img/components/override-menu-icon.png)](/img/components/override-menu-icon.png)
