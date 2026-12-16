---
title: Glossary
description: Global parameters, menu paths, and the avatar root in VRCFury.
---

## Global Parameter

A global parameter keeps its original name when VRCFury merges controllers. Use it when another controller or OSC needs that exact name. [Full Controller](../../components/full-controller/#global-parameters) normally gives a prefab’s parameters unique names so copies work independently.

## Menu Path

A menu path describes what you select in the expressions menu. For example, `Props/Camera` puts **Camera** inside **Props**. It’s independent of where the menu asset lives in Unity. See [Toggle](../../components/toggle/#menu-path).

## Root-only components

The avatar root is the GameObject with the VRC Avatar Descriptor. A root-only component belongs there or on a direct child reserved for VRCFury components. This keeps a nested prefab from changing avatar-wide settings unexpectedly.
