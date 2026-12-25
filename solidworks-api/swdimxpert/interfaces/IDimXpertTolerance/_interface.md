---
type: interface
interface: IDimXpertTolerance
docset: swdimxpert
deprecated: false
since_version: unknown
categories: [documents]
---

# IDimXpertTolerance

Allows you to access DimXpert geometric tolerance information for annotations on the DimXpertManager tab of the Management Panel.

## Remarks

DimXpert geometric tolerance annotations are configured by clicking the Geometric Tolerance icon on the DimXpert tool bar and entering information in the Geometric Tolerance Properties dialog. This interface accesses the tolerances, datums, and datum modifiers that are set in this dialog.

Use this interface to obtain circularity, cylindricity, circular runout, and total runout tolerance data. This interface is also the base class for several more specific interfaces (see See Also section below). You can access more general annotation information using IDimXpertAnnotation. Use the IDimXpertAnnotation::Type property to find out which specific interface is needed to acquire more information for a given tolerance type.

## Examples

- [Get DimXpert Tolerance1 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance1_Example_VB.htm)
- [Get DimXpert Tolerance1 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance1_Example_VBNET.htm)
- [Get DimXpert Features and Annotations Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Features_and_Annotations_in_a_Model_Example_CSharp.htm)

## See Also

- `IDimXpertPositionTolerance`
- `IDimXpertCompositeLineProfileTolerance`
- `IDimXpertCompositePositionTolerance`
- `IDimXpertSymmetryTolerance`
- `IDimXpertConcentricityTolerance`
- `IDimXpertLineProfileTolerance`
- `IDimXpertSurfaceProfileTolerance`
- `IDimXpertCompositeSurfaceProfileTolerance`
- `IDimXpertFlatnessTolerance`
- `IDimXpertOrientationTolerance`
- `IDimXpertStraightnessTolerance`
- `IDimXpertTangencyTolerance`

## Accessors

- `IDimXpertAnnotation.GetAppliedAnnotations`
- `IDimXpertAnnotation.IGetAppliedAnnotations`
- `IDimXpertPart.GetAnnotations`
- `IDimXpertPart.IGetAnnotations`
- `IDimXpertPart.GetAnnotation`
- `IDimXpertFeature.GetAppliedAnnotations`
- `IDimXpertFeature.IGetAppliedAnnotations`
- `IFeature.GetSpecificFeature2`
