---
type: method
interface: ISecondaryMemberUpToMembersFeatureData
member: SetFromPointMembers
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ISecondaryMemberUpToMembersFeatureData.SetFromPointMembers

Sets the structure system member(s) connected to a from point to create one or more secondary structure system up-to members.

## Signature

```csharp
System.Boolean SetFromPointMembers(System.Object Members)
```

## Parameters

- `Members` (System.Object): Array of IStructureSystemMemberFeatureDatas

## Return Value

True if From point member successfully set, false if not

## Remarks

This property is valid only if ISecondaryMemberUpToMembersFeatureData::MemberPointParametersType is set to swSecondaryMemberUpToMembersMemberPointParameters_e.swSecondaryMemberUpToMembersMemberPointParameters_FromPoint.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

See the ISecondaryMemberBetweenPointsFeatureData examples.
