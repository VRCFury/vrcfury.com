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

When suitable front/back hip sockets are present, VRCFury also assigns `hipsfront` and `hipsback`. 

On plugs, `Exclude sockets on own Hips` prevents a hip-mounted plug's public channel from matching your own hip sockets. It does not exclude other players' sockets, and custom channels can still explicitly match your own hip sockets.

## Changing Channels with Actions

Use [Change SPS Channels](../../actions/change-sps-channels/) in a Toggle or another action-capable component. Choose the plug/socket and configure its replacement channel list. The action applies that list while active and restores the normal channels when inactive.

**Each channel change adds several contacts. Use this sparingly.** The old `Legacy Change SPS Tags` action no longer does anything.
