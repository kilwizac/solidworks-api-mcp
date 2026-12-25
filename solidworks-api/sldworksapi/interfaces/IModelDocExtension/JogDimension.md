---
type: method
interface: IModelDocExtension
member: JogDimension
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.JogDimension

Gets or sets whether jog points are on or off on an interactively selected linear or ordinate dimension.

## Signature

```csharp
System.Boolean JogDimension(System.Boolean Jog, System.Int16 WitnessIndex)
```

## Parameters

- `Jog` (System.Boolean): True if jog points are on, false if not
- `WitnessIndex` (System.Int16): Index, 0 or 1, of linear dimension extension line; ignored if an ordinate dimension

## Return Value

True if operation succeeds, false if it fails

## Remarks

This method is equivalent to clicking the right-mouse button on a linear or ordinate dimension in the SOLIDWORKS Design user-interface, selecting Display Options on the shortcut menu, and selecting Jog.

Call IModelView::GraphicsRedraw after setting jog points to redraw the graphics area.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Add and Offset Dimension Extension Lines Jogs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Offset_Dimension_Extension_Lines_Jogs_Example_VB.htm)

## See Also

- `IDisplayDimension.GetJogParameters`
- `IDisplayDimension.SetJogParameters`
- `IDisplayDimension.Jogged`
- `IModelDocExtension.AddOrdinateDimension`
- `IDisplayDimension.AutoJogOrdinate`
