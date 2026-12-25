---
type: interface
interface: IDimXpertFeature
docset: swdimxpert
deprecated: false
since_version: unknown
categories: [features]
---

# IDimXpertFeature

Allows you to access DimXpert features and sub-features on the DimXpertManager tab of the Management Panel.

## Remarks

This interface is the base class for several more specific DimXpert feature interfaces (see the See Also section below). Use the IDimXpertFeature::Type property to find out which specific feature interface is needed to acquire more information for a given DimXpert feature.

Note that some features, such as swDimXpertFeatureType_e.swDimXpertFeature_Surface, do not have more specific interfaces. Those particular features are completely defined by the IDimXpertFeature interface.

## Examples

- [Get DimXpert Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VB.htm)
- [Get DimXpert Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VBNET.htm)
- [Get DimXpert Features and Annotations Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Features_and_Annotations_in_a_Model_Example_CSharp.htm)
- [Get DimXpert Display Dimensions and Feature (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_CSharp.htm)
- [Get DimXpert Display Dimensions and Feature (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VBNET.htm)
- [Get DimXpert Display Dimensions and Feature (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VB.htm)

## See Also

- `IDimXpertBestfitPlaneFeature`
- `IDimXpertChamferFeature`
- `IDimXpertCompoundClosedSlot3DFeature`
- `IDimXpertCompoundHoleFeature`
- `IDimXpertCompoundNotchFeature`
- `IDimXpertCompoundWidthFeature`
- `IDimXpertConeFeature`
- `IDimXpertCylinderFeature`
- `IDimXpertExtrudeFeature`
- `IDimXpertFilletFeature`
- `IDimXpertIntersectCircleFeature`
- `IDimXpertIntersectLineFeature`
- `IDimXpertIntersectPlaneFeature`
- `IDimXpertIntersectPointFeature`
- `IDimXpertPatternFeature`
- `IDimXpertPlaneFeature`
- `IDimXpertSphereFeature`

## Accessors

- `IAnnotation.GetDimXpertFeature`
- `IDimXpertAngleBetweenDimTol.OriginFeature`
- `IDimXpertAnnotation.Feature`
- `IDimXpertBestfitPlaneFeature.GetSubFeatures`
- `IDimXpertBestfitPlaneFeature.IGetSubFeatures`
- `IDimXpertCompositeDistanceBetweenDimTol.GetFeature`
- `IDimXpertCompositeDistanceBetweenDimTol.GetIntraFeature`
- `IDimXpertCompositeDistanceBetweenDimTol.GetOriginFeature`
- `IDimXpertCompoundClosedSlot3DFeature.GetBottomFeature`
- `IDimXpertCompoundClosedSlot3DFeature.GetEndFeatures`
- `IDimXpertCompoundHoleFeature.GetBottomFeature`
- `IDimXpertCompoundHoleFeature.GetReferenceFeature`
- `IDimXpertCompoundHoleFeature.GetSubFeatures`
- `IDimXpertCompoundHoleFeature.IGetSubFeatures`
- `IDimXpertCompoundNotchFeature.GetBottomFeature`
- `IDimXpertCompoundNotchFeature.GetEndFeature`
- `IDimXpertCompoundNotchFeature.GetOpenSideReferenceFeature`
- `IDimXpertCompoundNotchFeature.GetTopReferenceFeature`
- `IDimXpertCounterBoreDimTol.ReferenceFeature`
- `IDimXpertCounterSinkAngleDimTol.ReferenceFeature`
- `IDimXpertCounterSinkDiameterDimTol.ReferenceFeature`
- `IDimXpertDepthDimTol.ReferenceFeature`
- `IDimXpertDistanceBetweenDimTol.GetFeature`
- `IDimXpertDistanceBetweenDimTol.GetOriginFeature`
- `IDimXpertExtrudeFeature.GetBottomBlends`
- `IDimXpertExtrudeFeature.GetTopBlends`
- `IDimXpertExtrudeFeature.GetBottomFeature`
- `IDimXpertExtrudeFeature.GetReferenceFeature`
- `IDimXpertExtrudeFeature.GetSubFeatures`
- `IDimXpertExtrudeFeature.IGetSubFeatures`
- `IDimXpertFeature.GetAppliedFeatures`
- `IDimXpertFeature.IGetAppliedFeatures`
- `IDimXpertIntersectPlaneFeature.GetFeatures`
- `IDimXpertIntersectPointFeature.GetFeatures`
- `IDimXpertPart.GetFeatures`
- `IDimXpertPart.IGetFeatures`
- `IDimXpertPart.GetFeature`
- `IDimXpertPatternFeature.GetSubFeatures`
- `IDimXpertPatternFeature.IGetSubFeatures`
- `IDimXpertTangencyTolerance.OriginFeature`
- `IFeature.GetSpecificFeature2`
