---
type: interface
interface: IWeldmentTrimExtendFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IWeldmentTrimExtendFeatureData

Allows access to the data that defines a weldment trim extend feature.

## Remarks

Only bodies created by weldment features can be trimmed and extended. Only End Trim corner types can have multiple target and boundary bodies to trim. All other corner types can have only one target and boundary body to trim. For all other corner types, first valid body specified is used if more than one body is specified.

## Examples

- [Get Weldment Trim Extend Corner Type (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Weldment_Trim_Extend_Corner_Type_Example_VB.htm)
- [Get Weldment Trim Extend Corner Type (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Weldment_Trim_Extend_Corner_Type_Example_VBNET.htm)
- [Get Weldment Trim Extend Corner Type (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Weldment_Trim_Extend_Corner_Type_Example_CSharp.htm)

## See Also

- `IFeatureManager.InsertWeldmentTrimFeature2`
- `IFeatureManager.InsertWeldmentTrimFeature`

## Accessors

- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
