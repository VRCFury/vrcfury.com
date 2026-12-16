---
title: "Parameter Compressor"
description: "VRCFury tries compression automatically when parameters exceed the sync budget."
---

VRCFury automatically tries to compress eligible parameters when an avatar exceeds VRChat’s sync budget. Older prefabs may include a component called Parameter Compressor or Unlimited Parameters. Neither is required for new setups.

Several controls can share the same network capacity by sending their values in turn. Other players may see changes arrive one after another. If the avatar still exceeds the limit, the [menu controls](../toggle/) and [controllers](../full-controller/) are good places to check for unnecessary synced parameters.

## Example {#examples}

### Several outfit sliders change together

A preset moves six sliders at once. You see the whole outfit change immediately. If those sliders share a compressed parameter, another player may briefly see only some of the changes. Wait for the outfit to settle before comparing the final values.
