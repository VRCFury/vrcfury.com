---
title: "Fix Write Defaults"
description: "Choose how to handle mixed Write Defaults settings."
---

Write Defaults determines what happens to animated properties when a state leaves them unspecified. Mixing settings across controllers can leave a property stuck in an earlier pose. Fix Write Defaults adjusts the settings during the build.

The mode on the avatar root applies across the avatar. **Auto** reports its choice in the Inspector, so you can see which setting VRCFury would use before forcing a particular mode.

## Fix Mode

**Auto** follows the avatar’s existing settings. Check **Debug Info** to see which mode it chose.

**Force On** enables Write Defaults. **Force Off** leaves it on for additive layers and layers containing direct blend trees.

**Disabled** only configures layers managed by VRCFury and skips mixed-setting warnings.

[How Write Defaults works](../../technical/wd/) explains why some properties stay changed.

## Example {#examples}

### Check a toggle that won’t reset

1. If a jacket stays visible after you switch it off, check the [mixed Write Defaults guide](../../broken-wd/).
2. Add Fix Write Defaults once to the avatar root. Leave **Fix Mode** on **Auto** and read the result below it.
3. Try switching the jacket on and off again in Play Mode. Test other outfits that affect the same mesh too.

[![Auto selects WD off for this avatar](/img/components/fix-write-defaults.png)](/img/components/fix-write-defaults.png)
