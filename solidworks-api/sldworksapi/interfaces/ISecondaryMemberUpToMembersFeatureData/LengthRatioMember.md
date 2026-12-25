---
type: property
interface: ISecondaryMemberUpToMembersFeatureData
member: LengthRatioMember
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# ISecondaryMemberUpToMembersFeatureData.LengthRatioMember

Gets or sets the length ratio with which to offset this secondary structure system up-to member.

## Signature

```csharp
System.Double LengthRatioMember {get; set;}
```

## Return Value

0.0 <= Length ratio <= 1.0

## Remarks

This property is valid only if ISecondaryMemberUpToMembersFeatureData::SecondaryMemberOffsetType is set to swSecondaryMemberUpToMembersDistanceFromEndType_e.swSecondaryMemberUpToMembersDistanceFromEndType_LengthRatio.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
