---
type: property
interface: IComplexCornerTreatmentFeatureData
member: UserDefinedTrimFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features, geometry, ui]
readonly: false
---

# IComplexCornerTreatmentFeatureData.UserDefinedTrimFaces

Gets and sets the user-defined trim faces for this complex corner treatment feature.

## Signature

```csharp
System.Object UserDefinedTrimFaces {get; set;}
```

## Return Value

Array of IFace2

## Remarks

This property is valid only if IComplexCornerTreatmentFeatureData::PlanarTrimToolType is set to swCornerTreatmentPlanarTrimToolType_e.CornerTreatmentPlanarTrimTool_UserDefined.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
