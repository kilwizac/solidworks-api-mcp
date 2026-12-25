---
type: interface
interface: IDimXpertDimensionTolerance
docset: swdimxpert
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IDimXpertDimensionTolerance

Allows you to access DimXpert dimension tolerance information for annotations on the DimXpertManager tab of the Management Panel.

## Remarks

This interface is the base class for several more specific interfaces (see the See Also section below). You can access more general annotation information using IDimXpertAnnotation. Use the IDimXpertAnnotation::Type property to find out which specific interface is needed to acquire more information for a given DimXpert tolerance type.

## Examples

- [Get DimXpert Tolerance Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VB.htm)
- [Get DimXpert Tolerance Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VBNET.htm)
- [Get DimXpert Features and Annotations Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Features_and_Annotations_in_a_Model_Example_CSharp.htm)

## See Also

- `IDimXpertAngleBetweenDimTol`
- `IDimXpertChamferDimTol`
- `IDimXpertCompositeDistanceBetweenDimTol`
- `IDimXpertCounterBoreDimTol`
- `IDimXpertCounterSinkAngleDimTol`
- `IDimXpertCounterSinkDiameterDimTol`
- `IDimXpertDepthDimTol`
- `IDimXpertDistanceBetweenDimTol`
- `IDimXpertDiameterDimTol`
- `IDimXpertRadiusDimTol`

## Accessors

- `IDimXpertAnnotation.GetAppliedAnnotations`
- `IDimXpertAnnotation.IGetAppliedAnnotations`
- `IDimXpertPart.GetAnnotations`
- `IDimXpertPart.IGetAnnotations`
- `IDimXpertPart.GetAnnotation`
- `IDimXpertFeature.GetAppliedAnnotations`
- `IDimXpertFeature.IGetAppliedAnnotations`
- `IFeature.GetSpecificFeature2`
