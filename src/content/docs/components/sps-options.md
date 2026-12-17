---
title: "SPS Options"
description: "Configure the SPS menu, Auto Mode, and legacy support for an avatar."
---

SPS Options controls the shared SPS menu, automatic socket selection and compatibility with older systems. One component on the avatar root covers all plugs and sockets.

The **SPS Menu** settings control where the generated menu appears. A blank **Path Override** keeps the default location. A path moves the entire submenu, including the controls for individual sockets.

## Which sockets turn on?

[Auto Mode](../../sps/compatibility/#auto-mode) checks up to 16 eligible [sockets](../sps-socket/) for nearby plugs. It skips sockets that share their closest humanoid bone with one of your active plugs. A socket you turned on yourself stays under manual control.

**Legacy Mode** limits you to one active socket. Switching it off in game leaves the extra contacts and lights on the avatar. Use the [compatibility settings](../../sps/compatibility/#legacy-compatibility-options) to leave unused features out of the build.

## Example {#examples}

### Put SPS under Props

Add SPS Options once to the avatar root. Set **SPS Menu → Path Override** to `Props/SPS`. In the expressions menu, open **Props** to find the SPS submenu.

![SPS menu path set to Props/SPS with legacy and automatic selection settings](/img/components/sps-options.png)
