---
title: Menus, compatibility, and performance
---

Add **one `SPS Options` component to the avatar root** to configure the SPS menu, Auto Mode, and compatibility with older systems. Compatibility is configured here rather than individually on plugs and sockets.

## Legacy Compatibility Options

| Option | Purpose | Additional cost |
| --- | --- | --- |
| DPS/TPS/SPS1/SPS2 Plugs | Lets older plugs deform toward your sockets | 2 lights per socket. Requires Legacy Mode On |
| DPS/TPS/SPS1/SPS2 Sockets | Lets your plugs target older sockets | 2 contact senders per plug |
| TPS Plug Animations (Not Recommended, Rare) | Supports legacy TPS plug animations triggered by your sockets | 1 contact sender per socket. Requires legacy plug compatibility and Legacy Mode On |
| DPS Socket Animations (Not Recommended, Rare) | Supports legacy DPS socket animations triggered by your plugs | 1 light per plug. Requires legacy socket compatibility and Legacy Mode On |

The first two options are enabled by default. The last two are off by default. To remove all legacy lights and the extra legacy senders, disable all four options.

The `Legacy Mode` toggle in the expressions menu starts on by default. While it is on, **only one socket can be active at a time**. With it off, multiple sockets can stay active. In `Legacy Mode Menu`, choose whether it starts on and whether its state is saved between worlds.

Disabling Legacy Mode in the menu does not remove the cost of including compatibility in the avatar. Use the checkboxes in SPS Options to remove features entirely. Individual sockets can still override their legacy Hole/Ring type or light offset when compatibility is included.

## Cross-Version Limitations

* SPS2 plugs must have their Legacy Mode on to target SPS3 legacy-compatible sockets.
* Guided paths do not work across SPS2 and SPS3.
* Custom/private channels do not match across SPS2 and SPS3. Only the common public channel is shared.
* SPS3 plugs targeting SPS2 sockets use the non-offset position rather than respecting SPS2 radius offset.
* Legacy deformation compatibility does not guarantee legacy depth animations or haptics. Older DPS content may need upgrading to supply those features.

## Shadows and screen effects

An SPS3 plug can bend correctly while its shadow or a screen effect still shows the original shape. What matters is whether the plug detects the socket through **SPS3 contacts** or **DPS lights alone**. Turning on `Legacy Mode` alone doesn't cause this.

| Follows the bend? | SPS3 | DPS |
| --- | --- | --- |
| Visible mesh | Yes | Yes |
| Depth testing | Yes | Yes |
| Cast shadows | Yes | No |
| Camera depth | Yes | No |
| Depth normals | No | No |
| Motion vectors | No | No |

Unity's `ShadowCaster` pass can't read DPS lights. Without contact data, it draws the original shape into both shadow maps and `_CameraDepthTexture`. This affects shadows from directional, spot, and point lights. It can also leave a second outline in depth-based effects such as depth of field or soft particles.

Two limitations apply to **both socket types**.

* Effects that read `_CameraDepthNormalsTexture`, including some forms of ambient occlusion, can pick up the original shape.
* `_CameraMotionVectorsTexture` misses the bend itself and tracks the original shape when the whole plug moves. This can leave trails with motion blur or temporal anti-aliasing.

## Auto Mode

Auto Mode enables a socket when it touches a nearby plug and turns it off after the plug moves away. It accepts your own plugs as well as other players' plugs.

* It will not switch sockets while an automatically selected socket remains active. Move that socket away from the plug before selecting another.
* It only turns off sockets that it turned on. A socket you enabled manually is not taken over by Auto Mode.
* Legacy Mode's one-socket-at-a-time restriction still applies when Legacy Mode is on.
* Auto Mode checks the first **16 sockets** with a menu toggle and `Include in Auto selection?` enabled. If you have more than 16, uncheck this option on sockets you prefer to control manually.
* Auto Mode skips a socket while one of your active plugs shares its closest humanoid bone. For example, an active plug on your right hand prevents Auto Mode from selecting a socket on that hand.

Use `Include Auto Mode in Avatar` in SPS Options to include or remove Auto Mode, and choose its default and saved state.

## Menu Settings

Under `SPS Menu`, set `Path Override` to move or rename the generated menu, such as `Props/SPS`. The default is `SPS`. You can also override its icon and save active sockets between worlds.

When included, `Auto` appears before the socket toggles and `Legacy Mode` after them. There is no separate Options submenu or Stealth Mode.

## Performance

SPS3 uses contacts instead of GrabPass. The table shows the cost per plug or socket without depth or radius animations, legacy compatibility, haptics, or guided paths.

| Component | Senders | Receivers | Lights |
| --- | --- | --- | --- |
| Plug | 2 | 5 | 0 |
| Socket | 1 | 0 | 0 |

If you include Auto Mode and at least one socket is eligible, VRCFury adds **one shared receiver** for the whole avatar. It counts even if Auto Mode starts off.

Channel-changing actions can also add contacts. Disable compatibility options you do not need in SPS Options. Test your avatar in real worlds when evaluating performance.
