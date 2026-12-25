---
type: property
interface: ISecondaryMemberBetweenPointsFeatureData
member: RevDirectionDistanceMember2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISecondaryMemberBetweenPointsFeatureData.RevDirectionDistanceMember2

Gets and sets whether to reverse the direction of the offset for the second member of the primary structure system member pair.

## Signature

```csharp
System.Boolean RevDirectionDistanceMember2 {get; set;}
```

## Return Value

True to reverse the direction of the offset from the end of the second member, false to not

## Remarks

This property is valid only if ISecondaryMemberBetweenPointsFeatureData::SecondaryMemberOffsetType is set to swSecondaryMemberBetweenPointsDistanceFromEndType_e.swSecondaryMemberBetweenPointsDistanceFromEndType_Distance.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
