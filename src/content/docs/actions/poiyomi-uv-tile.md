---
title: "Poiyomi UV Tile"
description: "Control a section of a mesh by UV tile."
---

Poiyomi UV Tile shows or hides part of a mesh using [Poiyomi UV Tile Discard](https://www.poiyomi.com/special-fx/uv-tile-discard).

Choose the renderer and enter the tile’s row and column. Both run from 0 to 3. The action sets discard to 0 while active and 1 when inactive.

Under **Advanced UV Tile Options**, enable **Use UV Tile Dissolve** if the material uses dissolve. If you renamed the animated property in Poiyomi, enter only the added suffix in **Property Name Suffix**. For `_UDIMDiscardRow0_0_Hat`, enter `Hat`.

## Example

If the handle uses tile (0, 0), choose row 0 and column 0. Every face in that tile switches together.

[![Poiyomi UV Tile in the Unity Inspector](/img/actions/poiyomi-uv-tile.png)](/img/actions/poiyomi-uv-tile.png)
