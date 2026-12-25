---
type: property
interface: ISecondaryMemberBetweenPointsFeatureData
member: DistanceMember1
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISecondaryMemberBetweenPointsFeatureData.DistanceMember1

Gets and sets the offset from the end of the first member of the primary structure system member pair.

## Signature

```csharp
System.Double DistanceMember1 {get; set;}
```

## Return Value

0.0 <= Offset from end of first member <= length of Member 1

## Remarks

This property is valid only if ISecondaryMemberBetweenPointsFeatureData::SecondaryMemberOffsetType is set to swSecondaryMemberBetweenPointsDistanceFromEndType_e.swSecondaryMemberBetweenPointsDistanceFromEndType_Distance.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
