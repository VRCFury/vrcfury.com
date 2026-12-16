---
title: "Toggle"
description: "Create an on/off switch, hold button, or radial slider."
---

A Toggle gives you one control in the expressions menu. It can switch several things at once, such as showing a prop and changing the pose of the hand holding it.

The control can be a switch that stays on, a button that works while held, or a radial slider. All three use the same list of [actions](../../actions/).

## Options

### Menu Path

**Menu Path** determines the control’s name and location. Each slash adds a submenu. A path of `Props/Camera` puts **Camera** inside **Props**. [Move or Rename Menu Item](../move-menu-item/) can move a control that came with a prefab.

### Actions

**When toggle is enabled** lists the actions that run together. For example, [Object Toggle](../../actions/object-toggle/) can show a lantern while [Material Swap](../../actions/material-swap/) makes its glass glow. With **Turn On**, the lantern stays hidden while the switch is off, even if you left it visible in Unity.

### Saved Between Worlds

Remember the selection across world and avatar changes. This is useful for outfits and body adjustments.

### Use a Slider (Radial) {#use-slider-wheel}

The slider blends from the default pose at 0% to the enabled state at 100%. **Passthrough at 0%** releases control of those properties at zero so another layer can drive them. Enable it for exclusive tags or transitions on a slider.

On SDKs with adjustable parameter widths, **Override Slider Parameter Bits** trades synchronized precision for space. Leave it automatic for a [flipbook](#solution-2-create-a-slider) unless you need a specific width.

### Protect with Security

Set a [Security Pin Number](../security-pin-number/) on the avatar root first. The toggle stays off until you enter the PIN. Without a configured PIN the restriction has no effect.

### Default On

Start with the switch on. You can still turn it off in the menu.

### Show or hide when the animator is disabled {#showhide-when-animator-disabled}

Choose whether the object appears in the resting pose, such as during calibration or when another player disables animations. The option depends on **Default On**.

### Exclusive Tags

Give competing options the same tag. Enabling one turns the others off. Separate multiple tags with commas.

### Exclusive Off State

Use this for the fallback outfit. It turns on when all other toggles sharing the tag are off.

### Set Custom Menu Icon

Drag a texture into the icon field. For an existing menu item, use [Override Menu Icon](../override-menu-icon/).

### Separate Local State

Give the wearer a different animation from the one other players see.

### Enable Transition State

Play a clip as the toggle turns on. Reverse that clip on the way out or supply a separate exit animation. Local transitions can also differ.

### Use a Global Parameter

Choose a stable name for OSC or a [Full Controller](../full-controller/#global-parameters) to read. Use the same name on both sides.

### Hold Button

Keep the action active only while the button is pressed.

## Examples {#examples}

### Show a camera from the menu

1. Enter `Props/Camera` in **Menu Path**.
2. Under **When toggle is enabled**, choose **Add Action → Object Toggle**. Leave it on **Turn On** and drag Camera from the Hierarchy into the field.
3. Select **Props → Camera** in the expressions menu to show the camera. Select it again to hide it.

[![Turn On targets the Camera object under Props/Camera](/img/components/toggle.png)](/img/components/toggle.png)

To change the camera’s display at the same time, use **+** below the action to add a [Material Swap](../../actions/material-swap/).

### Choosing one outfit at a time {#toggle-sets-one-at-a-time}

#### Separate menu buttons {#solution-1-create-multiple-toggles-with-exclusive-tags}

Give each shirt the tag `tops` and each pair of pants `bottoms`. A jumpsuit tagged `tops,bottoms` switches off both groups. Each outfit keeps its own name and icon.

#### One slider with several presets {#solution-2-create-a-slider}

Enable **Use a Slider (Radial)** and add a [Flipbook Builder](../../actions/flipbook-builder/) action. Make one page per outfit and assign actions such as [Material Swap](../../actions/material-swap/) to each page. With passthrough enabled, zero is reserved for the off state.

The [outfit selector guide](../../guides/outfits/) shows both approaches with the same wardrobe.
