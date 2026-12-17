---
title: OGB haptics
---

Use the latest version of [OscGoesBrrr](https://osc.toys/). SPS haptics are on by default. If you need to turn them back on, choose **Tools → VRCFury → Settings → Enable SPS Haptics** in Unity. The checkbox on each plug and socket just shows the current setting.

* Plug touch covers the plug’s length. Frotting detects other plugs.
* Hand touch works on sockets attached to Hips when deformation is off or the plug collapses at some point along the path. A plain ring won’t react to hands.
* A [front hip socket](../channels/#automatic-socket-channels) also detects other players’ public or legacy sockets within a 10 cm radius of its opening.
* Touch and frotting use VRChat's sender velocity when available, regardless of OGB's motion-based setting.
* `ID sent to OGB` identifies the plug or socket. Slashes in IDs are replaced with underscores.

For touch feedback without deformation, see [SPS Touch Zone](../../components/sps-touch-zone/).
