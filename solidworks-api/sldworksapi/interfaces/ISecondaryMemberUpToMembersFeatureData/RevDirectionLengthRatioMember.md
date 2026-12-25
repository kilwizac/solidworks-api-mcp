---
type: property
interface: ISecondaryMemberUpToMembersFeatureData
member: RevDirectionLengthRatioMember
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# ISecondaryMemberUpToMembersFeatureData.RevDirectionLengthRatioMember

Gets or sets whether to flip the direction of the length ratio offset of this secondary structure system up-to member.

## Signature

```csharp
System.Boolean RevDirectionLengthRatioMember {get; set;}
```

## Return Value

True to flip the direction of the offset, false to not

## Remarks

This property is valid only if ISecondaryMemberUpToMembersFeatureData::SecondaryMemberOffsetType is set to swSecondaryMemberUpToMembersDistanceFromEndType_e.swSecondaryMemberUpToMembersDistanceFromEndType_LengthRatio.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
