---
type: method
interface: ISecondaryMemberUpToMembersFeatureData
member: SetPointMemberPairs
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ISecondaryMemberUpToMembersFeatureData.SetPointMemberPairs

Sets the point-member pair(s) used to create one or more secondary structure system up-to members.

## Signature

```csharp
System.Boolean SetPointMemberPairs(System.Object Points, System.Object Members)
```

## Parameters

- `Points` (System.Object): Array of IVertexes or ISketchPoints
- `Members` (System.Object): Array of IStructureSystemMemberFeatureDatas

## Remarks

Points and Members arrays must be ordered to create point-member pairs.

This method is valid only if ISecondaryMemberUpToMembersFeatureData::MemberPointParametersType is set to swSecondaryMemberUpToMembersMemberPointParameters_e.swSecondaryMemberUpToMembersMemberPointParameters_PointMemberPair.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
