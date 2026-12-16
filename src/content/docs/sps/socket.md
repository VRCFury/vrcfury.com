---
title: Set up a socket
---

An [SPS Socket](../../components/sps-socket/) sets the entrance position and the direction a plug should follow.

1. Choose **Tools → VRCFury → SPS → Create Socket**.
2. Parent the socket to the bone it should follow and move it to the entrance.
3. Rotate the socket until the orange arrow points inward.
4. Select **Enable Menu Toggle** if you want to switch the socket on and off in game.

[![Socket gizmo with the orange arrow pointing inward](/img/sps/socket-gizmo.png)](/img/sps/socket-gizmo.png)

## Controlling the socket from a menu {#menu-toggle}

With **Enable Menu Toggle** on, the socket can also take part in [Auto Mode](../compatibility/#auto-mode). To control the same switch from an Animator or OSC, select **Use a global parameter** and enter the exact parameter name. Each socket needs a different name, even if you put the switches in different submenus.

**Additional Actions While Menu Item is Active** follows the switch, even when the socket GameObject is inactive. Use it for a prop or pose that should appear as soon as the switch turns on. For an effect that depends on a nearby plug, use [Depth Animations](../animations/).

## Socket Modes

* `Auto` chooses Hole on the Head, Jaw, or Hips and Ring elsewhere. For compatibility, a hip socket with `rubbing` or `job` in its menu name uses Ring. Adding a guided path makes the entrance one-way and leaves the exit open by default.
* `Hole`: a one-sided target that collapses the plug.
* `Ring`: can be entered from either side by SPS plugs. DPS/TPS support is more limited.
* `One-Way Ring`: can only be entered from one side.

Unchecking `Enable Deformation` prevents this socket from attracting plugs, while allowing it to be used for animations or haptics.

## Radius Offset and Guided Paths

`Radius Offset` moves the target in the socket's up direction by the plug's radius. This is useful for hand-style sockets. You can enable it separately at the entrance and at each guided node. The offset follows the SPS3 plug's radius profile. Use `Limit Radius Offset` to cap how far a target can move.

Click `Add Guided Path Node` to guide the plug through **up to 4 nodes after the entrance**. Select the socket and use Unity's move, rotate, or scale tool to adjust the nodes. Each node needs a transform that contains no other SPS socket. Custom tangent overrides are no longer supported.

* Enable `Collapse until next node` where the plug should disappear. Consecutive collapsed sections act as one span. The plug tapers at the start of that span and gradually reappears at the reopening node. If it joins partway along the path, the span starts at the join.
* Enable `Collapse plug at exit` on the last node to end the plug there. Its tip tapers in place at the node. Leave this unchecked to let the plug continue out of the path.

In this two-node path, the plug disappears between the entrance and `Exit`. It reappears at `Exit` because **Collapse plug at exit** is off.

[![A guided path with a 0.03 local radius offset limit at the entrance, collapse until Node 2 and an open exit](/img/components/sps-socket-nodes.png)](/img/components/sps-socket-nodes.png)

Avatar sockets can be placed under non-uniformly scaled bones. World sockets still require a hierarchy with uniform, positive scale.

## Older plugs {#legacy-target}

With [legacy plug compatibility](../compatibility/#legacy-compatibility-options) enabled, a guided path presents a single hole to older plugs. **Override Legacy Type** changes what they see at the entrance. **Override Legacy Offset** moves that target in local space. Neither setting changes the path an SPS3 plug follows.
