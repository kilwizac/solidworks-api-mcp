---
type: property
interface: ISecondaryMemberUpToMembersFeatureData
member: DistanceMember
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# ISecondaryMemberUpToMembersFeatureData.DistanceMember

Gets or sets the distance with which to offset this secondary structure system up-to member.

## Signature

```csharp
System.Double DistanceMember {get; set;}
```

## Return Value

Distance in meters

## Remarks

This property is valid only if ISecondaryMemberUpToMembersFeatureData::SecondaryMemberOffsetType is set to swSecondaryMemberUpToMembersDistanceFromEndType_e.swSecondaryMemberUpToMembersDistanceFromEndType_Distance.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
