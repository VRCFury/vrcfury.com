---
title: Placing sockets on moving objects
---

A socket follows its parent. If you want one socket on each hand, put a separate [socket](../socket/) on each hand bone. A prefab can use [Armature Link](../../components/armature-link/) to find the bones at build time.

## Why

A constraint that moves one socket between hands can introduce jitter in contacts and PhysBones. A shared socket also shares its channels, animations, menu state, and guided path. With separate sockets, Auto Mode and [OGB](../haptics/) can distinguish the two locations.

## SPS3 and lights {#sps3-note}

SPS3 plugs and sockets work together without lights. If you don’t need older plugs, turn off legacy plug support in [SPS Options](../../components/sps-options/).

## Performance

A disabled socket stops attracting plugs, but still counts toward contact and light limits. Check the [contact and light counts](../performance/#common-setups) before duplicating a setup.

## Recommendation

Use a constraint when the target itself needs to move independently of its parent. For fixed attachment points, set the channels and menu toggle on each socket, then [test them](../testing/) one at a time.
