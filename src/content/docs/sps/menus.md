---
title: Menus and Auto Mode
---

Add one [SPS Options](../../components/sps-options/) component to the avatar root to customize the SPS expressions menu and control automatic socket selection.

## Menu Settings

Under `SPS Menu`, set `Path Override` to move or rename the generated menu, such as `Props/SPS`. The default is `SPS`. You can also override its icon and save active sockets between worlds.

When included, `Auto` appears before the socket toggles and [`Legacy Mode`](../compatibility/#legacy-compatibility-options) after them. You can choose the starting state of each toggle and whether it carries over between worlds. There is no separate Options submenu or Stealth Mode.

## Auto Mode

Auto Mode enables a socket when it touches a nearby plug and turns it off after the plug moves away. It accepts your own plugs as well as other players' plugs.

* It will not switch sockets while an automatically selected socket remains active. Move that socket away from the plug before selecting another.
* It only turns off sockets that it turned on. A socket you enabled manually is not taken over by Auto Mode.
* Legacy Mode's one-socket-at-a-time restriction still applies when Legacy Mode is on.
* Auto Mode checks the first **16 sockets** with a menu toggle and `Include in Auto selection?` enabled. If you have more than 16, uncheck this option on sockets you prefer to control manually.
* Auto Mode skips a socket while one of your active plugs shares its closest humanoid bone. For example, an active plug on your right hand prevents Auto Mode from selecting a socket on that hand.

Use `Include Auto Mode in Avatar` in SPS Options to include or remove Auto Mode and choose its default and saved state. When at least one socket is eligible, Auto Mode adds [one Local Only receiver](../performance/#additional-costs) shared by the whole avatar.
