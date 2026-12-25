---
type: method
interface: IModelDocExtension
member: AddOrdinateDimension
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.AddOrdinateDimension

Inserts an ordinate dimension.

## Signature

```csharp
System.Int32 AddOrdinateDimension(System.Int32 DimType, System.Double LocX, System.Double LocY, System.Double LocZ)
```

## Parameters

- `DimType` (System.Int32): Dimension type as defined in swAddOrdinateDims_e
- `LocX` (System.Double): X location for the dimension
- `LocY` (System.Double): Y location for the dimension
- `LocZ` (System.Double): Z location for the dimension

## Return Value

Error as defined by swCreateOrdDimError_e

## Remarks

Before using this method, select the base entity to act as the datum point for the ordinate dimension and any additional entities to include in the group of ordinate dimensions.

Selections made immediately after calling this method continue to add ordinate dimensions to the group of ordinate dimensions. When you finish adding ordinate dimensions to the group, use IModelDoc2::SetPickMode to return to the default selection mode.

Use IModelDoc2::EditOrdinate to add ordinate dimensions to an existing group of ordinate dimensions.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Display Grid Bubble (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Grid_Bubble_Example_VB.htm)
- [Create Ordinate Dimensions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ordinate_Dimensions_Example_CSharp.htm)
- [Create Ordinate Dimensions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ordinate_Dimensions_Example_VBNET.htm)
- [Create Ordinate Dimensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ordinate_Dimensions_Example_VB.htm)

## See Also

- `IDisplayDimension`
- `IModelDocExtension.JogDimension`
- `IModelDoc2.AlignOrdinate`
- `IModelDoc2.ReattachOrdinate`
- `IDrawingDoc.AlignOrdinate`
- `IDrawingDoc.CreateOrdinateDim4`
- `IDrawingDoc.EditOrdinate`
- `IDrawingDoc.InsertHorizontalOrdinate`
- `IDrawingDoc.InsertVerticalOrdinate`
