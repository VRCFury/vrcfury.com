---
title: "UdonDI - Inject Field"
description: "Fill a field on a Udon behaviour when the scene builds."
---

Inject Field fills in a reference on a Udon behaviour when the world builds or enters Play Mode. Each copy of a prefab can find the same scene object without you assigning it by hand.

## How matching works

The field belongs to a Udon behaviour on the same GameObject as Inject Field. Its name must match exactly. There are two ways to find a value for it.

* **Registered components** match by field type and the ID from [Register Component](../udon-di-register/). A blank ID matches a blank registration.
* **Scene components** match by type across the scene, without registration or an ID. Editor-only objects and components are excluded.

A single reference needs exactly one match. An array receives all matches. Both require at least one result. The [video player guide](../../worlds/#example) shows how to connect two prefabs.

## Example {#examples}

### Connect a video player to the lobby

1. Register the access controller as `Lobby`.
2. On the video player, enter `accessControl` as the field name and `Lobby` as the ID.
3. Enter Play Mode and inspect the player’s `accessControl` field. It should point to the lobby controller. If two controllers match, give them distinct IDs.
