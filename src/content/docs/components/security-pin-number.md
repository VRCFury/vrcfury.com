---
title: "Security Pin Number"
description: "Require a PIN for selected toggles and objects."
---

Security Pin Number adds a keypad to the expressions menu. A single PIN unlocks all protected toggles and restricted objects on the avatar. You choose which ones to lock.

The lock runs in the avatar’s animator. It cannot protect files in a distributed Unity package.

## What the PIN unlocks

The avatar root holds one PIN of **4 to 10 digits**, using **1 through 7**. Entering the digits in order in the **Security** submenu releases two kinds of restrictions.

* A [protected Toggle](../toggle/#protect-with-security) stays off until unlocked.
* [Security Restricted](../security-restricted/) keeps a whole object and its children disabled until unlocked.

## Example {#examples}

### Lock a camera toggle

1. Add Security Pin Number to the avatar root. Choose **4 to 10 digits** using **1 through 7**. The example uses `2415`.
2. On the camera’s Toggle, enable [Protect with Security](../toggle/#protect-with-security).
3. In the **Security** submenu, press **2 → 4 → 1 → 5** for this example. You can now turn on the camera.

[![Example PIN 2415 on the avatar root](/img/components/security-pin-number.png)](/img/components/security-pin-number.png)
