---
type: property
interface: ISimpleCornerTreatmentFeatureData
member: UserDefinedTrimFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features, geometry, ui]
readonly: false
---

# ISimpleCornerTreatmentFeatureData.UserDefinedTrimFaces

Gets and sets the user-defined trim faces for this simple corner treatment feature.

## Signature

```csharp
System.Object UserDefinedTrimFaces {get; set;}
```

## Return Value

Array of IFace2

## Remarks

This property is valid only if ISimpleCornerTreatmentFeatureData::PlanarTrimToolType is set to swCornerTreatmentPlanarTriimToolType_e.CornerTreatmentPlanarTrimTool_UserDefined.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
