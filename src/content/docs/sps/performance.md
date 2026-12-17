---
title: Performance Rank
---

On PC, a single public SPS socket with default compatibility adds **two lights**. That puts the avatar in **Very Poor** for lights. If you only need SPS3 plugs, turn off **DPS/TPS/SPS1/SPS2 Plugs** in [SPS Options](../../components/sps-options/) before building. Switching off `Legacy Mode` in game leaves the lights on the avatar.

## What VRChat counts {#performance}

[VRChat’s PC rank limits](https://creators.vrchat.com/avatars/avatar-performance-ranking-system/) apply to the whole avatar. Each number is the most you can have at that rank. Your lowest rating across all categories determines your overall rank.

| Rank | Contacts | Lights |
| --- | --- | --- |
| Excellent | 8 | 0 |
| Good | 16 | 0 |
| Medium | 24 | 0 |
| Poor | 32 | 1 |

Contacts include senders and receivers, even on disabled objects. VRChat excludes receivers marked **Local Only**. The counts below use that rule. They cover desktop avatars with one fixed public channel, up to four renderers per plug, and no optional animations or guided paths.

## Common setups

Each row starts with an avatar that has no other contacts or lights. The default settings include support for both older plugs and older sockets.

| Setup | Contacts | Lights |
| --- | --- | --- |
| One socket, defaults | 1 | 2 |
| One socket, compatibility off | 1 | 0 |
| One plug, defaults | 11 | 0 |
| One plug, compatibility off | 9 | 0 |
| One plug and one socket, defaults | 12 | 2 |
| Two plugs, compatibility off | 17 | 0 |

## Base cost

* **A socket** adds 1 sender at the entrance. Disabling deformation removes that sender. A socket with no animations needs no counted receivers.
* **A plug** adds 2 senders and 5 receivers for deformation and interaction, plus 1 receiver to measure scale. Each additional group of up to 4 renderers adds 3 receivers. Disabling deformation removes the path receiver and the extra renderer groups.
* **Scale detection** uses 1 sender shared by the entire avatar, plus 1 receiver per distinct transform being measured. The plug’s scale receiver is already included above. The first plug costs 9 contacts and the next costs 8. A hip plug that uses upper-leg spacing can also need a receiver for the left upper leg.

## Legacy compatibility

These costs apply when a public channel is available, even if you switch to a private channel in game. See [Compatibility](../compatibility/#legacy-compatibility-options) for which systems need each option.

| Option | Added per plug or socket |
| --- | --- |
| DPS/TPS/SPS1/SPS2 Plugs | 2 lights and 1 scale constraint per deforming socket |
| DPS/TPS/SPS1/SPS2 Sockets | 2 senders per plug |
| TPS Plug Animations | 1 sender per compatible socket |
| DPS Socket Animations | 1 light per compatible plug |

## Animations and measurements

[Depth and radius animations](../animations/) on a plug reuse its receivers. On a socket, count each measurement setup once, even if several animations use it.

| Socket setting | Extra counted receivers |
| --- | --- |
| Self only or Others only | 1 for each side used |
| Self and Others together | 4 total, including both single-side receivers |
| Local units | 1 scale receiver for the socket if needed |
| Meters or plug lengths | 0 scale receivers |
| Radius or width for older plugs | 1 shared width receiver if older plugs can interact through the public channel |

Injected measurements share the same receivers. For example, a socket with a Local depth animation for both Self and Others costs **7 contacts** on its own. That includes 1 entrance sender, 4 measurement receivers, 1 scale receiver and the shared scale sender. Adding another depth animation with the same settings costs **0** more.

## Other options {#additional-costs}

* Each socket starts with 1 constraint. Scale detection adds 2 constraints per measured transform and 1 shared by the avatar. On an avatar with only plugs, that means 3 constraints for the first plug and 2 for each additional plug.
* Each [guided path node](../socket/#radius-offset-and-guided-paths) after the entrance adds 1 sender and 1 parent constraint. A positive radius offset limit needs scale detection for that position. Enabling the offset adds 1 scale constraint even with an unlimited offset, which adds no contacts.
* [Auto Mode](../menus/#auto-mode) adds 1 Local Only receiver and 2 constraints shared by the avatar when at least one socket is eligible. It adds **0 ranked contacts**.
* A Touch Sender adds 1 sender. A Touch Zone adds 2 Local Only receivers. [OGB haptics](../haptics/) reuse existing depth receivers or add Local Only receivers. The extra touch and rubbing receivers are Local Only.
* [Channel changes](../channels/) can add one copy of each affected sender or receiver per distinct set of tags. Identical sets reuse the same component. Multiple tags on a single contact still count as one contact.

Check the built avatar in the VRChat SDK for the final totals. Constraints, renderers, and other avatar features can also lower your rank.
