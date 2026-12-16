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

## When a switch works on only one platform {#mobile-sync}

First check **Tools → VRCFury → Settings → Align Mobile Parameters to match Desktop**. It’s on by default. If the menu switches agree but the object doesn’t change, check the [platform options on its actions](../actions/).

VRCFury uses the path of the object that owns a Toggle or Full Controller to name its private parameters. If one part of that path differs, such as `Props/Jacket` and `Props/Jacket Quest`, VRCFury can rename the object during the mobile build. It looks for matching Toggle menu paths and private Full Controller parameters. Two copies of the same prefab can make that match ambiguous.

Check **Desktop/Mobile Object Alignment** in the [build work log](../faq/#build-log) for automatic renames. If a warning lists parameters that won’t sync, look under the named component or Avatar Descriptor. Check for duplicate menu paths, extra parent objects, and differences in spelling. Reupload desktop first if you changed [parameter compression](../components/parameter-compressor/).
