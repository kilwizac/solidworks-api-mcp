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

- [IPrimaryMemberFacePlaneIntersectionFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberFacePlaneIntersectionFeatureData.html)
- [IPrimaryMemberPointLengthFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPointLengthFeatureData.html)
- [IPrimaryMemberPathSegmentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPathSegmentFeatureData.html)
- [IPrimaryMemberRefPlaneFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberRefPlaneFeatureData.html)
- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)

## Accessors

- `IComplexCornerTreatmentFeatureData.GetBodyTrimMembers`
- `IComplexCornerTreatmentFeatureData.GetPlanarTrimMembers`
- `ICornerMember.GetUnderlyingMemberFeature`
- `IFeature.GetSpecificFeature2`
- `IModelDocExtension.CreateStructureSystemMemberData`
- `IProfileGroupFolder.GetStructureSystemMembers`
- `ISecondaryMemberBetweenPointsFeatureData.GetMemberPairs`
- `ISecondaryMemberSupportPlaneFeatureData.GetMemberPairs`
- `ISecondaryMemberUpToMembersFeatureData.GetFromPointMembers`
- `ISecondaryMemberUpToMembersFeatureData.GetPointMemberPairs`
- `ITwoMemberCornerTreatmentFeatureData.GetCornerGroupMembers`
