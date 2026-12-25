---
type: method
interface: ISecondaryMemberUpToMembersFeatureData
member: GetFromPoint
returns: void
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ISecondaryMemberUpToMembersFeatureData.GetFromPoint

Gets the point from which to extend this secondary structure system up-to member.

## Signature

```csharp
void GetFromPoint(out System.Object Point, out System.Int32 PointType)
```

## Parameters

- `Point` (System.Object): IVertex or ISketchPoint
- `PointType` (System.Int32): Type of Point as defined by swSelectType_e

## Remarks

This method is valid only if ISecondaryMemberUpToMembersFeatureData::MemberPointParametersType is set to swSecondaryMemberUpToMembersMemberPointParameters_e.swSecondaryMemberUpToMembersMemberPointParameters_FromPoint.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
