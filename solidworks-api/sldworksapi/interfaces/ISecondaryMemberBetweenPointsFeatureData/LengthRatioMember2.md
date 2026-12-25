---
type: property
interface: ISecondaryMemberBetweenPointsFeatureData
member: LengthRatioMember2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISecondaryMemberBetweenPointsFeatureData.LengthRatioMember2

Gets and sets the length ratio offset from the end of the second member of the primary structure system member pair.

## Signature

```csharp
System.Double LengthRatioMember2 {get; set;}
```

## Return Value

0.0 <= Length ratio offset from the end of the second member <= 1.0

## Remarks

This property is valid only if ISecondaryMemberBetweenPointsFeatureData::SecondaryMemberOffsetType is set to swSecondaryMemberBetweenPointsDistanceFromEndType_e.swSecondaryMemberBetweenPointsDistanceFromEndType_LengthRatio.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
