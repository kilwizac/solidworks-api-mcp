---
type: method
interface: IDisplayDimension
member: GetDimension
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [dimensions]
---

# IDisplayDimension.GetDimension

Obsolete. Superseded by IDisplayDimension::GetDimension2.

## Signature

```csharp
System.Object GetDimension()
```

## Return Value

Dimension

## Remarks

SOLIDWORKS can display a dimension more than once. For example, a base-extrude dimension can be brought into three different views on a drawing. These three dimensions are referred to as display dimensions and are represented by the IDisplayDimension object in the SOLIDWORKS API. The original base-extrude dimension is represented by the IDimension object in the SOLIDWORKS API.

## Examples

- [Get Block Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Information_Example_VB.htm)
- [Get Component Via Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Via_Display_Dimension_Example_VB.htm)
- [Get Display Dimension Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_Dimension_Properties_Example_VB.htm)
- [Iterate Through Dimensions in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Iterate_Through_Dimensions_in_Model_Example_VB.htm)
- [Set Dimensions to Mid-tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Dimensions_to_Mid-Tolerance_Example_VB.htm)
- [Traverse Feature Dimensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Feature_Dimensions_Example_VB.htm)
- [Unlink Dimensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Unlink_Dimensions_Example_VB.htm)

## See Also

- `IFeature.Parameter`
- `IFeature.IParameter`
- `IModelDoc2.Parameter`
- `IModelDoc2.IParameter`
- `IDisplayDimension.IGetDimension`
