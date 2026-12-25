---
type: interface
interface: IDimXpertAnnotation
docset: swdimxpert
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IDimXpertAnnotation

Allows you to access DimXpert annotations on the DimXpertManager tab of the Management Panel.

## Remarks

This interface is the base class for three types of annotation interface: IDimXpertTolerance, IDimXpertDimensionTolerance, and IDimXpertDatum. Use the IDimXpertAnnotation::Type property to find out which specific interface is needed to acquire more information for a given DimXpert annotation type.

## Examples

- [Get DimXpert Tolerance Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VB.htm)
- [Get DimXpert Tolerance Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VBNET.htm)
- [Get DimXpert Features and Annotations Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Features_and_Annotations_in_a_Model_Example_CSharp.htm)

## Accessors

- `IDimXpertAnnotation.GetAppliedAnnotations`
- `IDimXpertAnnotation.IGetAppliedAnnotations`
- `IDimXpertFeature.GetAppliedAnnotations`
- `IDimXpertFeature.IGetAppliedAnnotations`
- `IDimXpertGtol.Annotation`
- `IDimXpertPart.GetAnnotations`
- `IDimXpertPart.IGetAnnotations`
- `IDimXpertPart.GetAnnotation`
- `IDimXpertPart.InsertGtol`
- `IFeature.GetSpecificFeature2`
