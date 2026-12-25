---
type: property
interface: IPrimaryMemberPointLengthFeatureData
member: DirectionReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IPrimaryMemberPointLengthFeatureData.DirectionReference

Gets and sets the reference indicating the direction of this member.

## Signature

```csharp
System.Object DirectionReference {get; set;}
```

## Return Value

IEdge or ISketchSegment

## Remarks

This property is:
- required for 3D sketches.
- valid only when IPrimaryMemberPointLengthFeatureData::EndCondition is swPrimaryMemberPointLengthEndCondition_e:
  - swPrimaryMemberPointLengthEndCondition_UpToPlane
  - swPrimaryMemberPointLengthEndCondition_Length

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
