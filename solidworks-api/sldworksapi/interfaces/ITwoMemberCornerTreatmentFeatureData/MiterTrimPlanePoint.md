---
type: property
interface: ITwoMemberCornerTreatmentFeatureData
member: MiterTrimPlanePoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# ITwoMemberCornerTreatmentFeatureData.MiterTrimPlanePoint

Gets and sets the point through which to create the miter trim for this two member corner treatment feature.

## Signature

```csharp
System.Object MiterTrimPlanePoint {get; set;}
```

## Return Value

IRefPoint

## Remarks

This property is valid only if ITwoMemberCornerTreatmentFeatureData::CornerTreatmentTrimType is set to swCornerTreatmentTrimType_e.swCornerTreatmentTrim_MiterTrim.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
