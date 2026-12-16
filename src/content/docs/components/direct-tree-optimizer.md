---
title: "Direct Tree Optimizer"
description: "Combine compatible animator layers into a direct blend tree."
---

Direct Tree Optimizer combines compatible FX layers into a direct blend tree. The animator can evaluate several independent switches on one layer, reducing the work it does each frame.

VRCFury already optimizes eligible layers it creates. Direct Tree Optimizer on the avatar root extends that process to the base avatar’s FX layers.

Independent switches are good candidates. When two layers animate the same property, the result can depend on their order, so VRCFury may keep them separate.

Additive layers, layers with a weight other than 1, and layers targeted by an Animator Layer Control stay separate. Check **LayerToTree Optimizer** in the [build work log](../../faq/#build-log) for the decision on each layer.

## Example {#examples}

### Check two clothing switches

1. Try the jacket and scarf [toggles](../toggle/) separately in Play Mode, then turn both on.
2. Turn the jacket off first. Repeat in the opposite order.
3. Compare with the optimizer disabled. Watch the collar if both switches also change the same neck shape.
