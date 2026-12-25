---
type: method
interface: IModelDocExtension
member: CreateStructureSystem
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [core, ui]
---

# IModelDocExtension.CreateStructureSystem

Creates a structure system feature using the specified primary and secondary member arrays.

## Signature

```csharp
Feature CreateStructureSystem(System.Object PrimaryMembersData, System.Object SecondaryMembersData)
```

## Parameters

- `PrimaryMembersData` (System.Object): Array of primary IStructureSystemMemberFeatureData objects; null or Nothing if none
- `SecondaryMembersData` (System.Object): Array of secondary IStructureSystemMemberFeatureData objects; null or Nothing if none

## Return Value

IFeature

## Remarks

The feature returned is an IStructureSystemFolder. Use IFeature::GetSpecificFeature2 to get the specific interface.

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
