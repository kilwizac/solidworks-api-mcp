---
type: method
interface: IDisplayDimension
member: SetJogParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
---

# IDisplayDimension.SetJogParameters

Set the linear dimension extension line to be jogged.

## Signature

```csharp
System.Boolean SetJogParameters(System.Int16 WitnessIndex, System.Boolean Jogged, System.Double Offset1, System.Double Offset2, System.Double Offset1to2)
```

## Parameters

- `WitnessIndex` (System.Int16): Index of the linear dimension extension line to jog
- `Jogged` (System.Boolean): True whether the linear dimension extension is jogged, false if not
- `Offset1` (System.Double): First line segment of the linear dimension extension line
- `Offset2` (System.Double): Second line segment of the linear dimension extension line; this is the line segment to jog
- `Offset1to2` (System.Double): Distance by which to offset Offset1 and Offset2 for the jog

## Remarks

Call IModelView::GraphicsRedraw after calling this method to redraw the graphics area.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Add and Offset Dimension Lines Jogs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Offset_Dimension_Extension_Lines_Jogs_Example_VB.htm)

## See Also

- `IModelDocExtension.JogDimension`
- `IDisplayDimension.GetJogParameters`
