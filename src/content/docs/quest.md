---
title: Quest compatibility
---

The Quest version can use simpler meshes, mobile shaders, and fewer props. VRCFury helps the two uploads agree on expression parameters. You still choose the mobile assets and materials.

## Upload order

1. Build the desktop version first.
2. Upload the mobile version to the same avatar ID on the same computer. VRCFury stores the desktop parameter list locally. Separate Unity projects are fine if both use the same VRCFury version.
3. If the desktop parameters change, upload desktop again, then mobile.

## What needs to match?

Give shared parameters identical names. Their order and the parameter files themselves can differ. Keep the same hierarchy paths for matching prefabs where possible.

For example, a Quest avatar can keep a jacket switch and omit the desktop-only particle controls. Test the jacket on both versions. If it doesn’t sync, compare its parameter name and the prefab’s location before rearranging the list.
