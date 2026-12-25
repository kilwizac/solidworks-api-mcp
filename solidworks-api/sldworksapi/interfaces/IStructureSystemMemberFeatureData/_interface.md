---
type: interface
interface: IStructureSystemMemberFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IStructureSystemMemberFeatureData

Allows access to a structure system member.

## Remarks

This interface is the superclass of IPrimaryStructuralMemberFeatureData and ISecondaryStructuralMemberFeatureData.

See the IStructureSystemFolder Remarks.

For more information about structure system members, see the SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > Primary Member PropertyManager and Secondary Member PropertyManager topics.

## Examples

See the IPrimaryMemberFacePlaneIntersectionFeatureData examples.

See the IPrimaryMemberPointLengthFeatureData examples.

See the IPrimaryMemberPathSegmentFeatureData examples.

See the IPrimaryMemberRefPlaneFeatureData examples.

See the ISecondaryMemberBetweenPointsFeatureData examples.

## Accessors

- `IComplexCornerTreatmentFeatureData.GetBodyTrimMembers`
- `IComplexCornerTreatmentFeatureData.GetPlanarTrimMembers`
- `IModelDocExtension.CreateStructureSystemMemberData`
- `IProfileGroupFolder.GetStructureSystemMembers`
- `ISecondaryMemberBetweenPointsFeatureData.GetMemberPairs`
- `ISecondaryMemberSupportPlaneFeatureData.GetMemberPairs`
- `ISecondaryMemberUpToMembersFeatureData.GetFromPointMembers`
- `ISecondaryMemberUpToMembersFeatureData.GetPointMemberPairs`
- `ITwoMemberCornerTreatmentFeatureData.GetCornerGroupMembers`
- ICornerMember::GetUnderlyingMemberFeature and then IFeature::GetSpecificFeature2
