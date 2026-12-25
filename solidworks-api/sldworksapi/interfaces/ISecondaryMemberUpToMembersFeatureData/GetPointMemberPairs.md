---
type: method
interface: ISecondaryMemberUpToMembersFeatureData
member: GetPointMemberPairs
returns: void
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ISecondaryMemberUpToMembersFeatureData.GetPointMemberPairs

Gets the point-member pair(s) used to create one or more secondary structure system up-to members.

## Signature

```csharp
void GetPointMemberPairs(out System.Object Points, out System.Object Members, out System.Object PointTypes)
```

## Parameters

- `Points` (System.Object): Array of IVertexes or ISketchPoints
- `Members` (System.Object): Array of IStructureSystemMemberFeatureDatas
- `PointTypes` (System.Object): Array of Points types as defined by swSelectType_e

## Remarks

Points and Members arrays are ordered to create point-member pairs.

This method is valid only if ISecondaryMemberUpToMembersFeatureData::MemberPointParametersType is set to swSecondaryMemberUpToMembersMemberPointParameters_e.swSecondaryMemberUpToMembersMemberPointParameters_PointMemberPair.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
