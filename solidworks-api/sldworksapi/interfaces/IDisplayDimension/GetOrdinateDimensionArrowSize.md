---
type: method
interface: IDisplayDimension
member: GetOrdinateDimensionArrowSize
returns: void
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
---

# IDisplayDimension.GetOrdinateDimensionArrowSize

Gets the diameter of the circle for the arrow of the base ordinate dimension.

## Signature

```csharp
void GetOrdinateDimensionArrowSize(out System.Boolean UseDoc, out System.Double ArrowSize)
```

## Parameters

- `UseDoc` (System.Boolean): True to use the document setting for the diameter of the circle for the arrow of the base ordinate dimension, false to use the diameter of the circle for the arrow of the base ordinate dimension set by IDisplayDimension::SetOrdinateDimensionArrowSize if the base ordinate dimension standard is set to DIN
- `ArrowSize` (System.Double): Diameter of the circle for the arrow of the base ordinate dimension

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Ordinate Dimensions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ordinate_Dimensions_Example_CSharp.htm)
- [Create Ordinate Dimensions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ordinate_Dimensions_Example_VBNET.htm)
- [Create Ordinate Dimensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ordinate_Dimensions_Example_VB.htm)

## See Also

- `IDisplayDimension.AutoJogOrdinate`
- `IDisplayDimension.DisplayAsChain`
- `IDisplayDimension.Elevation`
- `IDisplayDimension.Jogged`
- `IDisplayDimension.EndSymbol`
- `IDisplayDimension.GridBubble`
- `IModelDocExtension.AddOrdinateDimension`
- `IDrawingDoc.InsertOrdinate`
- `IDrawingDoc.InsertHorizontalOrdinate`
- `IDrawingDoc.InsertVerticalOrdinate`
- `IDrawingDoc.CreateOrdinateDim4`
