---
title: Channels
---

A plug and socket must share a channel to interact. Both components have the same channel editor:

* `Include Public SPS Channel` allows ordinary public interactions and is enabled by default.
* Add up to **2 custom channels**. Each has `Allow Self` and `Allow Others` choices.
* The `Final channel list` shows the effective channels, including automatic channels.

VRCFury ignores capitalization and spaces at either end of a channel name. If you turn off the public channel, add at least one custom channel or the build will fail.

For a private pairing, disable the public channel on both components and give them a matching custom channel. To target either of two groups, add both channels: a match on either is enough. SPS3 no longer supports plug exclude tags.

## Automatic Socket Channels

Sockets with the public channel enabled also receive channels based on placement:

| Placement | Channels |
| --- | --- |
| Hips | `hips` |
| Head / Jaw | `head` |
| Chest / Upper Chest | `chest` |
| Left Hand | `hand`, `handleft` |
| Right Hand | `hand`, `handright` |
| Left Foot / Toes | `foot`, `footleft` |
| Right Foot / Toes | `foot`, `footright` |

A hip socket that collapses the plug anywhere along its path also gets `hipsfront` or `hipsback`. VRCFury compares the entrance with the Hips bone, using both upper legs to determine which way the avatar faces. An entrance directly below the hips counts as front.

**Exclude own hip sockets if plug is on hips** uses a wider area. It covers Hips, either Upper Leg, Spine, Chest, and Upper Chest. When both the plug and socket are in this group, the plug skips that socket on your own public channel. Other players’ sockets and explicit custom channel matches still work.

## Changing Channels with Actions

Use [Change SPS Channels](../../actions/change-sps-channels/) in a Toggle or another action-capable component. Choose the plug/socket and configure its replacement channel list. The action applies that list while active and restores the normal channels when inactive.

**Each channel change adds several contacts. Use this sparingly.** The old `Legacy Change SPS Tags` action no longer does anything.
