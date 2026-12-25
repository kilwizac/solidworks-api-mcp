---
type: method
interface: IDisplayDimension
member: GetJogParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
---

# IDisplayDimension.GetJogParameters

Gets the jog in a linear dimension extension line.

## Signature

```csharp
System.Boolean GetJogParameters(System.Int16 WitnessIndex, ref System.Boolean Jogged, ref System.Double Offset1, ref System.Double Offset2, ref System.Double Offset1to2)
```

The help page gives `Jogged`, `Offset1`, `Offset1to2` and `Offset2` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `WitnessIndex` (System.Int16): Index of linear dimension extension line whose jog to get
- `Jogged` (System.Boolean): True if the linear dimension extension line is jogged, false if not
- `Offset1` (System.Double): First line segment of the linear dimension extension line
- `Offset2` (System.Double): Second line segment of the linear dimension extension line; this is the line segment that is jogged
- `Offset1to2` (System.Double): Third line segment of the linear dimension extension line

## Return Value

True if the operation succeeds, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Add and Offset Dimension Extension Lines Jogs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Offset_Dimension_Extension_Lines_Jogs_Example_VB.htm)

## See Also

- `IDisplayDimension.SetJogParameters`
- `IModelDocExtension.JogDimension`
