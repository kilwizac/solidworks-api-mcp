---
type: property
interface: IDisplayDimension
member: Type2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
readonly: true
---

# IDisplayDimension.Type2

Gets the type of dimension.

## Signature

```csharp
System.Int32 Type2 {get;}
```

## Return Value

Type of dimension as defined by swDimensionType_e

## Remarks

After using this property, use IModelDoc2::GraphicsRedraw2 to redraw the graphics window to see your changes.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Chamfer Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_CSharp.htm)
- [Get Chamfer Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VBNET.htm)
- [Get Chamfer Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VB.htm)
- [Get DimXpert Display Dimensions and Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_CSharp.htm)
- [Get DimXpert Display Dimensions and Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VBNET.htm)
- [Get DimXpert Display Dimensions and Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VB.htm)

## See Also

- `IDisplayDimension.GetType`
- `IDisplayDimension.Diametric`
