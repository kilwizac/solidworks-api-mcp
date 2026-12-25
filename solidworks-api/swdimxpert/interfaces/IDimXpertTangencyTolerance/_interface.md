---
type: interface
interface: IDimXpertTangencyTolerance
docset: swdimxpert
deprecated: false
since_version: unknown
categories: [documents]
---

# IDimXpertTangencyTolerance

Allows you to access DimXpert tangency tolerances.

## Remarks

Tangency tolerances are created automatically by the system when dimensions are created that constrain aspects of the part.

You can access more general geometric tolerance information using IDimXpertTolerance.

## Examples

- [Get DimXpert Tolerance6 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance6_Example_VB.htm)
- [Get DimXpert Tolerance6 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance6_Example_VBNET.htm)
- [Get DimXpert Features and Annotations in a Model Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Features_and_Annotations_in_a_Model_Example_CSharp.htm)

## Accessors

- `IDimXpertAnnotation.GetAppliedAnnotations`
- `IDimXpertAnnotation.IGetAppliedAnnotations`
- `IDimXpertPart.GetAnnotations`
- `IDimXpertPart.IGetAnnotations`
- `IDimXpertPart.GetAnnotation`
- `IDimXpertFeature.GetAppliedAnnotations`
- `IDimXpertFeature.IGetAppliedAnnotations`
- `IFeature.GetSpecificFeature2`
