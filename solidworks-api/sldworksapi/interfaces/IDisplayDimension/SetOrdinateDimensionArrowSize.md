---
type: method
interface: IDisplayDimension
member: SetOrdinateDimensionArrowSize
returns: void
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
---

# IDisplayDimension.SetOrdinateDimensionArrowSize

Sets the diameter of the circle for the arrow of the base ordinate dimension if the base ordinate dimension standard is set to DIN.

## Signature

```csharp
void SetOrdinateDimensionArrowSize(System.Boolean UseDoc, System.Double ArrowSize)
```

## Parameters

- `UseDoc` (System.Boolean): True to use the document setting for the diameter of the circle for the arrow of the base ordinate dimension, false to use the diameter of the circle for the arrow of the base ordinate dimension set by this method if the base ordinate dimension standard is set to DIN
- `ArrowSize` (System.Double): Diameter of the circle for the arrow of the base ordinate dimension if the base ordinate dimension standard is set to DIN

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Ordinate Dimensions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ordinate_Dimensions_Example_CSharp.htm)
- [Create Ordinate Dimensions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ordinate_Dimensions_Example_VBNET.htm)
- [Create Ordinate Dimensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ordinate_Dimensions_Example_VB.htm)

## See Also

- `IDisplayDimension.GetOrdinateDimensionArrowSize`
- `IDisplayDimension.AutoJogOrdinate`
- `IDisplayDimension.DisplayAsChain`
- `IDisplayDimension.Elevation`
- `IDisplayDimension.EndSymbol`
- `IDisplayDimension.GridBubble`
- `IDisplayDimension.Jogged`
- `IModelDocExtension.AddOrdinateDimension`
- `IDrawingDoc.CreateOrdinateDim4`
- `IDrawingDoc.InsertOrdinate`
- `IDrawingDoc.InsertHorizontalOrdinate`
- `IDrawingDoc.InsertVerticalOrdinate`
