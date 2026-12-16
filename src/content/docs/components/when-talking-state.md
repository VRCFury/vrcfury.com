---
title: "When-Talking State"
description: "Play an action on vowel sounds."
---

When-Talking State plays the same actions for all vowel sounds. It’s useful for a voice indicator or a character with a single open-mouth pose.

The [actions](../../actions/) run while VRChat reports a vowel (Viseme values **10–14**). Consonants and pauses can switch them off even with the microphone open. [Advanced Visemes](../advanced-visemes/) provides separate actions for individual sounds.

## Example {#examples}

### Light up a headset microphone

1. Make the illuminated part a separate object named `Mic Light`.
2. Add **Object Toggle**, choose **Turn On** and drag in Mic Light.
3. Say a sustained “ah”, then pause. The light should stay on for the vowel and switch off during the pause.

[![Turn On targets the headset’s Mic Light](/img/components/when-talking-state.png)](/img/components/when-talking-state.png)

If the lamp shares a mesh with the headset, use a [Material Property action](../../actions/material-property/) to increase emission instead.
