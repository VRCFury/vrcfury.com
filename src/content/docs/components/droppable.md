---
title: "Droppable (World Constraint)"
description: "Use World Drop to leave a prop in place."
---

Droppable was an older way to leave a prop in place while the avatar moved away. The **World Drop** action on a [Toggle](../toggle/) now handles both dropping the prop and picking it back up.

## Example {#examples}

### Leave a camera in the world

1. Add a [Toggle](../toggle/) to the camera prefab.
2. Set **Menu Path** to `Props/Leave Camera`.
3. Choose **Add Action → World Drop** and assign the camera object.

Turn the toggle on and walk away. The camera should stay where you left it. Turn the toggle off to bring it back.
