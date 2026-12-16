---
title: Depth, radius, and parameters
---

Both plugs and sockets can animate blendshapes, objects, clips, or other [VRCFury actions](../../actions/) based on insertion depth. Enable `Depth Animations` on the component and add an action.

* Set the range over which the animation blends in or out. Depth is **0 at the plug tip**, negative when inserted, and positive when away from the entrance.
* New animations default to **Local** units, so their ranges scale with the avatar. The editor also shows the corresponding distances in meters.
* Use **Meters** only when you intentionally want a fixed world-space range. Changing between Local and Meters converts the range using the component's current scale.
* **Plugs** units express distance in plug lengths.
* Type directly into the range fields to use values beyond the slider's displayed range.
* Set `Allow Self` and `Allow Others` for each animation. Plug animations can also filter `Allow Hole` and `Allow Ring`.
* Use `Smoothing Seconds` to soften changes.

Socket depth animations also offer **Weight by local plug radius**. Set the local radius that should produce full animation weight. Smaller plugs produce less weight. This uses the plug's overall radius, independently of entry radius animations.

## Plug Entry Radius Animations

Sockets can animate based on the **radius of the plug at the socket entrance**. Use this to make an opening widen as a plug enters without building a custom animator.

* On the socket, enable `Plug Entry Radius Animations` and add actions.
* Set the radius range and actions, as with depth animations. New ranges use Local units and cannot be negative.
* SPS3 plugs provide a changing radius profile as they move through the entrance.
* The value fades in over the last 5% of a plug length before an SPS3 plug's tip reaches the entrance.
* Legacy plugs fade from zero at tip contact to their estimated radius at 5% insertion. Older setups that do not supply radius information stay at zero.

These values are **radius**, not diameter. Entry radius animations do not support Reverse Clip or the Plugs units option in the editor.

## Inject Parameters

Custom controllers can read SPS measurements through [Full Controller’s Inject Parameters](../../components/full-controller/#inject-parameters). Choose the source plug or socket, the measurement, and units where applicable to drive a parameter in your controller.

| Measurement | Meaning |
| --- | --- |
| Depth | Insertion depth: zero at the tip, negative inside, positive outside |
| Velocity | Movement along the plug's length |
| Plug Length | The interacting plug's length, or this plug's own length when the source is a plug |
| Plug Radius | The plug's overall radius |
| Plug Entry Radius | Radius at the socket entrance. Available when the source is a socket |
| Plug Is Legacy / Socket Is Legacy | 1 when the interacting plug/socket is present and uses a pre-SPS3 system. Otherwise 0 |
| Plug is Other Player / Socket is Other Player | 1 when the selected interaction is with another player. Otherwise 0 |
| Socket Is Hole | 1 for a hole or a guided path that collapses the plug anywhere, even if the exit is open. Uses the source socket or the socket interacting with the source plug |

Names change to describe the counterpart of the selected plug/socket. The true/false measurements have no units.

For measurements with units, **Local** is usually preferred because it scales with the avatar. **Meters** stays in world-space units. **Plug Lengths** normalizes the measurement to the plug's length. Legacy size and entry-radius values depend on the data supplied by the older setup and may be approximate or unavailable.

See [compatibility](../compatibility/) for limitations when one avatar uses an older system.
