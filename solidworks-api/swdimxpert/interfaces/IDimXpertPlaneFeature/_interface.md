---
type: interface
interface: IDimXpertPlaneFeature
docset: swdimxpert
deprecated: false
since_version: unknown
categories: [features]
---

# IDimXpertPlaneFeature

Allows you to access specific information about DimXpert planes on the DimXpertManager tab of the Management Panel.

## Remarks

You can access more general DimXpert feature information using IDimXpertFeature.

## Examples

- [Get DimXpert Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VB.htm)
- [Get DimXpert Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VBNET.htm)
- [Get DimXpert Features and Annotations Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Features_and_Annotations_in_a_Model_Example_CSharp.htm)

## Accessors

- `IDimXpertPart.GetFeatures`
- `IDimXpertPart.IGetFeatures`
- `IDimXpertPart.GetFeature`
- `IDimXpertCompoundClosedSlot3DFeature.GetPlaneFeatures`
- `IDimXpertCompoundNotchFeature.GetPlaneFeatures`
- `IDimXpertCompoundWidthFeature.GetPlaneFeatures`
- `IDimXpertIntersectCircleFeature.GetPlaneFeature`
- `IDimXpertIntersectLineFeature.GetPlaneFeatures`
- `IFeature.GetSpecificFeature2`
