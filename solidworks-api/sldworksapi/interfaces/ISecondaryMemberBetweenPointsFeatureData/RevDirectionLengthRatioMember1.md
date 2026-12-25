---
type: property
interface: ISecondaryMemberBetweenPointsFeatureData
member: RevDirectionLengthRatioMember1
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISecondaryMemberBetweenPointsFeatureData.RevDirectionLengthRatioMember1

Gets and sets whether to reverse the direction of the length ratio offset for the first member of the primary structure system member pair.

## Signature

```csharp
System.Boolean RevDirectionLengthRatioMember1 {get; set;}
```

## Return Value

True to reverse the direction of the length ratio offset from the end of the first member, false to not

## Remarks

This property is valid only if ISecondaryMemberBetweenPointsFeatureData::SecondaryMemberOffsetType is set to swSecondaryMemberBetweenPointsDistanceFromEndType_e.swSecondaryMemberBetweenPointsDistanceFromEndType_LengthRatio.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
