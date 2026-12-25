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

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

See the ICornerManagementFolder examples.
