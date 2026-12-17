---
title: Compatibility
---

SPS3 supports DPS, TPS, SPS1, and SPS2 plugs and sockets by default. Add one [SPS Options](../../components/sps-options/) component to the avatar root to choose which compatibility features to include.

## Legacy Compatibility Options

| Option | Purpose | Additional cost |
| --- | --- | --- |
| DPS/TPS/SPS1/SPS2 Plugs | Lets older plugs deform toward your sockets | 2 lights per socket. Requires Legacy Mode On |
| DPS/TPS/SPS1/SPS2 Sockets | Lets your plugs target older sockets | 2 contact senders per plug |
| TPS Plug Animations (Not Recommended, Rare) | Supports legacy TPS plug animations triggered by your sockets | 1 contact sender per socket. Requires legacy plug compatibility and Legacy Mode On |
| DPS Socket Animations (Not Recommended, Rare) | Supports legacy DPS socket animations triggered by your plugs | 1 light per plug. Requires legacy socket compatibility and Legacy Mode On |

These costs apply to public channels. See [Performance Rank](../performance/) for the total cost of a plug or socket.

The first two options are enabled by default. The last two are off by default. To remove all legacy lights and the extra legacy senders, disable all four options.

The `Legacy Mode` toggle in the [SPS menu](../menus/#menu-settings) starts on by default. While it is on, **only one socket can be active at a time**. With it off, multiple sockets can stay active. In `Legacy Mode Menu`, choose whether it starts on and whether its state is saved between worlds.

Disabling Legacy Mode in the menu does not remove the cost of including compatibility in the avatar. Use the checkboxes in SPS Options to remove features entirely. Individual sockets can still override their legacy Hole/Ring type or light offset when compatibility is included.

## Cross-Version Limitations

* SPS2 plugs must have their Legacy Mode on to target SPS3 legacy-compatible sockets.
* Guided paths do not work across SPS2 and SPS3.
* Custom/private channels do not match across SPS2 and SPS3. Only the common public channel is shared.
* SPS3 plugs targeting SPS2 sockets use the non-offset position rather than respecting SPS2 radius offset.
* Legacy deformation compatibility does not guarantee legacy depth animations or haptics. Older DPS content may need upgrading to supply those features.

## Shadows and screen effects

An SPS3 plug can bend correctly while its shadow or a screen effect still shows the original shape. What matters is whether the plug detects the socket through **SPS3 contacts** or **DPS lights alone**. Turning on `Legacy Mode` alone doesn't cause this.

| Follows the bend? | SPS socket | DPS socket |
| --- | --- | --- |
| Visible mesh<small class="sps-examples">The plug’s shape under direct and additional lighting</small> | Yes | Yes |
| Depth testing<small class="sps-examples">Which parts of objects behind the plug are hidden</small> | Yes | Yes |
| Cast shadows<small class="sps-examples">Realtime shadows from directional, spot, and point lights</small> | Yes | No |
| Camera depth<small class="sps-examples">Mochie ScreenFX Aura and Sobel outlines, depth-based fog, depth of field, soft particles, Poiyomi Depth Rim Lighting, and lilToon Depth Fade</small> | Yes | No |
| Depth normals<small class="sps-examples">Unity’s Scalable Ambient Obscurance and the normals debug view</small> | No | No |
| Motion vectors<small class="sps-examples">Motion blur, temporal anti-aliasing (TAA), and depth of field with TAA</small> | No | No |

Unity's `ShadowCaster` pass can't read DPS lights. Without contact data, it draws the original shape into both shadow maps and `_CameraDepthTexture`. A depth-based outline can then appear beside the bent plug.

Two limitations apply to **both socket types**.

* Effects that read `_CameraDepthNormalsTexture` can shade the original shape.
* `_CameraMotionVectorsTexture` misses the bend itself and tracks the original shape when the whole plug moves. This can leave trails.
