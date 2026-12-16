---
title: Troubleshooting
description: Find help with missing scripts, failed avatar uploads, stuck toggles and clothing that moves incorrectly.
sidebar:
  label: Overview
---

## Installation and Unity

* [I added the repository, but VRCFury isn’t in Unity](../common-questions/#vrcfury-doesnt-show-up-or-install-or-update)
* [My prefab says Missing Script](../common-questions/#missing-script)
* [Unity shows red errors in the Console](../script-errors/)
* [An old installer prevents the project from opening](../common-questions/#errors-caused-by-really-old-vrcfury-installs)

## Upload errors

* [The SDK says Preprocess Callback Failed](../common-questions/#preprocess-callback-failed)
* [Unity can’t create a state behaviour](../common-questions/#failed-to-create-state-behaviour)
* [I get an error after switching to Android](../common-questions/#android)

## In Play Mode or VRChat

* [A toggle turns off but the object stays visible](../broken-wd/)
* [Clothes change size or flip over](../clothes/#warning-about-mis-matched-rigs)
* [A blendshape stops at 100](../common-questions/#blendshapes-are-clamped-from-0-to-100)
* [My Quest and PC avatars don’t match](../quest/)
* [An SPS socket doesn’t respond](../sps/testing/)

## Where to find the build work log {#build-log}

To inspect a build without uploading, right-click the avatar in the Hierarchy and choose **VRCFury → Build an Editor Test Copy**. Select the copy to inspect the controllers and menu on its Avatar Descriptor.

In the project folder, open `Packages/com.vrcfury.temp/Builds/`. Look in your avatar’s folder for `_ work-log.txt`. Search for a mesh name, parameter, or controller layer to see what VRCFury changed. Copy the log elsewhere if you need to keep it. A later build can replace it.

If you need to compare controllers, menus, or parameters at different stages, enable **Tools → VRCFury → Utilities → Make debug copy during build**. The `Backups` folder contains copies from the start of preprocessing, immediately before and after VRCFury, and after parameter compression. Turn this off again when you finish. It can slow down builds considerably.

[More questions](../common-questions/) · [Automatic fixes](../fixes/) · [Get help on Discord](https://vrcfury.com/discord)
