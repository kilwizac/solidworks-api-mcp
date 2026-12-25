---
type: method
interface: IModelDocExtension
member: CreateStructureSystemMemberData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [core, ui]
---

# IModelDocExtension.CreateStructureSystemMemberData

Creates the specified structure system member.

## Signature

```csharp
System.Object CreateStructureSystemMemberData(System.Int32 MemberType)
```

## Parameters

- `MemberType` (System.Int32): Type of member as defined by swStructureSystemMemberCreationType_e

## Return Value

IStructureSystemMemberFeatureData

## Remarks

See the IStructureSystemFolder Remarks.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the ICornerManagementFolder examples.

See the IPrimaryMemberFacePlaneIntersectionFeatureData examples.

See the IPrimaryMemberPointLengthFeatureData examples.

See the IPrimaryMemberPathSegmentFeatureData examples.

See the IPrimaryMemberRefPlaneFeatureData examples.

See the ISecondaryMemberBetweenPointsFeatureData examples.
