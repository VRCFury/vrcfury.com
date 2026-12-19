---
title: Unity script errors
description: Restore missing VRCFury menus and scripts after a compiler error or a damaged Library cache.
---

If VRCFury is installed but missing from **Add Component**, avoid saving affected prefabs until Unity can load their scripts again. The same advice applies to **The associated script can not be loaded** and **Type has an extra field**.

## Check the first compiler error {#possible-cause-1-one-of-your-other-plugins-failed-to-compile}

Open **Window → General → Console** and make sure the red error icon is enabled. Note the first error, then click **Clear**. Compiler errors usually remain. A single broken package can keep other tools from loading.

<details>
<summary>Which package should I update?</summary>

Read the file path at the start of the error. Close Unity before changing packages in VRChat Creator Companion or ALCOM.

* **Poiyomi**. Update from the [Poiyomi repository](https://poiyomi.github.io/vpm/).
* **Gesture Manager**. Check for an update in the project’s package list.
* **AV3Manager or Av3Emulator**. If the error persists after updating, try removing the affected tool in a backup copy of the project. Gesture Manager is another way to test your avatar.

Reopen the project and let Unity finish compiling. If a downloaded prefab still has a [missing script](../common-questions/#missing-script), check its dependencies with the creator.

</details>

## No compiler errors, but scripts are still missing {#possible-cause-2-unity-cache-corruption}

A crash or interrupted package update can leave Unity’s script cache out of date.

**Restart Unity first.** VRCFury’s automatic repair may only need a restart to take effect.

If scripts are still missing after the restart, rebuild the cache.

1. Close Unity and back up the project.
2. In the project folder, delete **only the Library folder**. Leave Assets, Packages and ProjectSettings in place.
3. Reopen the project. Unity rebuilds the cache by importing the assets again, which can take a while.

If only one prefab is still broken, compare it with a backup from before the error. Rebuilding the cache can’t restore references that were lost when the prefab was saved.
