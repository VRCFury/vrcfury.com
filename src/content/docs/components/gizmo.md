---
title: "Gizmo"
description: "Mark a position or direction in Unity’s Scene view."
---

Gizmo draws a label, sphere or arrow in Unity’s Scene view. It gives someone positioning a prefab a visible reference even when the object has no mesh. The marker stays in the editor.

The object’s Transform sets the marker’s origin. **Text** labels the point, **Sphere Radius** marks an area around it, and **Arrow Length** controls the size of the arrow. **Rotation** changes the arrow’s direction without rotating the object.

## Example {#examples}

### Mark a camera lens

1. Add Gizmo to an empty object at the center of the lens. Set **Text** to `Lens`.
2. Set **Sphere Radius** to `0.05` and **Arrow Length** to `0.12`. Adjust **Rotation** until the arrow points along the camera’s view.
3. Select the [prefab](../../artists/) in the Scene view and check the direction from the side. The marker only appears in the editor.

[![Lens label with a sphere radius of 0.05 and an arrow length of 0.12](/img/components/gizmo.png)](/img/components/gizmo.png)
