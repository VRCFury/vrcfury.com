---
title: Performance Rank
---

For each plug and socket, add the rows for the features you use. Count [avatar-wide costs](#avatar-wide) only once. These PC figures assume one public channel.

## Plugs {#performance}

| Per plug | Constraints | Contacts | Lights |
| --- | ---: | ---: | ---: |
| <span id="base-cost"></span>Plug | 2 | 8 | 0 |
| Each group of 4 renderers after the first 4 | 0 | 3 | 0 |
| Depth and radius animations | 0 | 0 | 0 |
| [Legacy Socket Compatibility](../compatibility/#legacy-compatibility-options) | 0 | 2 | 0 |
| Legacy DPS Socket Animations | 0 | 0 | **1** |

## Sockets {#sockets}

| Per socket | Constraints | Contacts | Lights |
| --- | ---: | ---: | ---: |
| <span id="common-setups"></span>Socket | 1 | 1 | 0 |
| Each [guided path node](../socket/#radius-offset-and-guided-paths) | 1 | 1 | 0 |
| Each radius offset | 1 | 0 | 0 |
| <span id="animations-and-measurements"></span>At least one animation with `Allow Self` | 0 | 1 | 0 |
| At least one animation with `Allow Others` | 0 | 1 | 0 |
| At least one animation with both `Allow Self` and `Allow Others` | 0 | 2 | 0 |
| Local measurements or `Limit Radius Offset` at the entrance (count once even if both apply) | 2 | 1 | 0 |
| Each guided path node with `Limit Radius Offset` | 2 | 1 | 0 |
| <span id="legacy-compatibility"></span>[Legacy Plug Compatibility](../compatibility/#legacy-compatibility-options) | 1 | 0 | **2** |
| Legacy TPS Plug Animations | 0 | 1 | 0 |
| Legacy Plug Compatibility when measuring another player’s plug radius or width | 0 | 1 | 0 |

With deformation off, the Socket row adds 1 constraint and 0 contacts.

Count each animation row once per socket. If one animation allows both, all three rows apply (4 contacts total).

SPS measures scale so local distances and offset limits follow avatar resizing.

## Avatar-wide costs {#avatar-wide}

| Once per avatar | Constraints | Contacts | Lights |
| --- | ---: | ---: | ---: |
| Shared scale detector for any plug, local measurement or radius offset limit | 1 | 1 | 0 |
| <span id="additional-costs"></span>[Auto Mode](../menus/#auto-mode) with eligible sockets | 2 | 0 | 0 |

## Other features {#other-features}

<table>
  <thead>
    <tr><th scope="col">Feature</th><th scope="col">Constraints</th><th scope="col">Contacts</th><th scope="col">Lights</th></tr>
  </thead>
  <tbody>
    <tr><td>Touch Sender</td><td>0</td><td>1</td><td>0</td></tr>
    <tr><td>Touch Zone</td><td>0</td><td>0</td><td>0</td></tr>
    <tr><td><a href="../haptics/">OGB haptics</a></td><td>0</td><td>0</td><td>0</td></tr>
    <tr>
      <td><a href="../../actions/change-sps-channels/">Change SPS Channels</a></td>
      <td colspan="3">Can double the contact count for the selected plug or socket.</td>
    </tr>
  </tbody>
</table>

## Legacy Mode in game {#legacy-mode}

**With `Legacy Mode` off, SPS compatibility lights are disabled and have no in-game rendering cost.** VRChat still counts them toward your [Performance Rank](https://creators.vrchat.com/avatars/avatar-performance-ranking-system/).

One public socket adds **2 lights** by default, enough for a **Very Poor** rank on PC. To remove those lights, disable legacy plug compatibility in [SPS Options](../../components/sps-options/) before building.
