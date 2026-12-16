---
title: "Security Restricted"
description: "Keep an object disabled until you enter the avatar PIN."
---

Security Restricted keeps a GameObject and its children disabled until the wearer enters the correct PIN. It works even when the object has no menu control of its own.

The restriction applies to the entire branch below the protected object. It only takes effect if the avatar root has a [Security Pin Number](../security-pin-number/).

## Example {#examples}

### Lock a group of props

1. Set a [Security Pin Number](../security-pin-number/) on the avatar root. Without it the restriction has no effect.
2. Group `Camera` and `Tripod` under an empty object named `Photo Kit`. Add Security Restricted to Photo Kit.
3. Check that neither prop appears before you enter the PIN. After unlocking, each prop still follows its own visibility settings.

If the tripod should always be available, protect only the camera’s [Toggle](../toggle/#protect-with-security).
