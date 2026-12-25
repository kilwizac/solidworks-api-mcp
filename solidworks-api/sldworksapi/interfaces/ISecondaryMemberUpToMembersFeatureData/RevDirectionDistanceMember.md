---
type: property
interface: ISecondaryMemberUpToMembersFeatureData
member: RevDirectionDistanceMember
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# ISecondaryMemberUpToMembersFeatureData.RevDirectionDistanceMember

Gets or sets whether to flip the direction of the distance offset for this secondary structure system up-to member.

## Signature

```csharp
System.Boolean RevDirectionDistanceMember {get; set;}
```

## Return Value

True to flip the direction of the offset, false to not

## Remarks

This property is valid only if ISecondaryMemberUpToMembersFeatureData::SecondaryMemberOffsetType is set to swSecondaryMemberUpToMembersDistanceFromEndType_e.swSecondaryMemberUpToMembersDistanceFromEndType_Distance.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
