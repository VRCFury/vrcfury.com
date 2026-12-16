---
title: "Toes Puppet"
description: "Control toe curl and spread with a single puppet."
---

Toes Puppet adds a two-axis control to the expressions menu. Moving it up or down bends the toes, and moving it sideways spreads them. You supply the poses as blendshapes or animations.

## Puppet directions

The avatar root holds the three sets of [actions](../../actions/) for the **Toes** control. **Down** curls the toes, **Up** lifts them, and both left and right use **Splay**.

For feet with toe bones, each direction can play a clip of the corresponding pose. For a mesh with toe blendshapes, each direction can drive a different shape.

## Example {#examples}

### Map three poses to the puppet

1. Add Toes Puppet to the avatar root. On each row add a [BlendShape action](../../actions/blendshape/) targeting the foot mesh.
2. For **Down** choose the curled pose, `ToesDown`. For **Up** use `ToesUp`.
3. Assign `Spread` to **Splay**. Move the **Toes** puppet left and right. Both directions spread the toes.

[![Down, Up and Splay each drive a different shape on Body](/img/components/toes-puppet.png)](/img/components/toes-puppet.png)
