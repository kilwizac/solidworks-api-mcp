---
type: interface
interface: IStructureSystemFolder
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IStructureSystemFolder

Allows access to a structure system folder.

## Remarks

This interface accesses the top-level folder of a structure system in the FeatureManager design tree. The structure system folder contains one or more profile group folders. Each profile group folder contains profile references and structure system members.

When a structure system is created in the user interface, the Corner Management PropertyManager opens automatically. When structure systems are created using the API, a Corner ManagementX folder is automatically created for each structure system in the FeatureManager design tree.

A structure system and its corner management folder appears similar to the following in the FeatureManager design tree. In parentheses are the APIs that you use to access the corresponding item:

- Structure System1 (IStructureSystemFolder accessors)

- Structure System Grid1

- <ansi inch> <c channel><3 x 5> (1) (IProfileGroupFolder accessors)

- Plane2 (profile reference plane - IProfileGroupFolder::GetPlane)

- Sketch11 (profile sketch - IProfileGroupFolder::GetSketch)

- Member1 (structure system member - IProfileGroupFolder::GetStructureSystemMembers)

- Corner Management1 (ICornerManagementFolder accessors)

- Complex Corner Group1 (ICornerTreatmentGroupFolder accessors)

- Corner5 (ICornerTreatmentFeatureData accessors and then cast to IComplexCornerTreatmentFeatureData)

- more corners...

(Each corner in a complex corner group contains multiple corner members. If you edit a corner to open a Corner Management PropertyManager in the user interface, on the Complex tab are three boxes that list corner members for Trim Tool, Body Trim, and Planar Trim. Use ICornerMember to access these corner members.)

- Two member Corner Group1 (ICornerTreatmentGroupFolder accessors)

- Corner1 (ICornerTreatmentFeatureData accessors and then cast to ITwoMemberCornerTreatmentFeatureData)

- more corners...

(Each corner in a two member corner group contains two corner members, one for Trim Tool, and one for Body Trim. Use ICornerMember to access these corner members.)

- Simple Corner Group1 (ICornerTreatmentGroupFolder accessors)

- Corner9 (ICornerTreatmentFeatureData accessors and then cast to ISimpleCornerTreatmentFeatureData)

- more corners...

To create a structure system:
1. Create an IStructureSystemMemberFeatureData object for every primary and secondary structure system member you intend to create.
2. Create IStructureSystemSplitMember objects as needed. Use IStructureSystemMemberFeatureData::IsSplit to indicate that split members exist.
3. Create one or more IStructureSystemMemberProfile objects as the number of different profiles is needed.
4. Cast the IStructureSystemMemberFeatureData objects to IPrimaryStructuralMemberFeatureData objects and ISecondaryStructuralMemberFeatureData objects as needed.
5. Create specific primary member feature data objects by casting IPrimaryStructuralMemberFeatureData objects to:
   - IPrimaryMemberFacePlaneIntersectionFeatureData
   - IPrimaryMemberPathSegmentFeatureData
   - IPrimaryMemberPointLengthFeatureData
   - IPrimaryMemberRefPlaneFeatureData
6. Create specific secondary member feature data objects by casting ISecondaryStructuralMemberFeatureData objects to:
   - ISecondaryMemberBetweenPointsFeatureData
   - ISecondaryMemberSupportPlaneFeatureData
7. Use the methods and properties on the specific primary and secondary member feature data objects to detail the structure system members.
8. Call IModelDocExtension::CreateStructureSystem(primaryFDArray, secondaryFDArray), where primaryFDArray is an array of primary IStructureSystemMemberFeatureData objects and secondaryFDArray is an array of secondary IStructureSystemMemberFeatureData objects created in step 1.

To edit a structure system:
1. Get the structure system folder feature, which is returned by IModelDocExtension::CreateStructureSystem in step 8 above. Then call the accessor of this interface, IFeature::GetSpecificFeature2.
   (Or call both accessors of this interface.)
2. Use IStructureSystemFolder::GetProfileGroupFolders to access the profile group folders in a structure system folder.
3. Use IProfileGroupFolder methods and properties to get the sketch, reference plane, and structure system members in each profile group folder.
4. Use IStructureSystemMemberFeatureData::StructureSystemMemberType to determine whether a structure system member retrieved in step 3 is a primary or a secondary member.
5. Call IStructureSystemMemberFeatureData::AccessSelections before editing the selections used to create the structure system. Call IStructureSystemMemberFeatureData::ReleaseSelectionAccess after editing.
6. Cast IStructureSystemMemberFeatureData objects to their subclass feature data objects (see create steps 5 and 6).
7. If you need to change a structure member's profile, use IStructureSystemMemberFeatureData::MemberProfile to get the IStructureSystemMemberProfile object for each structure member.
8. Complete the structure system edit by calling IStructureSystemMemberFeatureData::GetFeature, calling methods and properties on objects retrieved in previous steps as required, and finally calling IFeature::ModifyDefinition.

Use the examples as models to create and edit structure sytems in your own applications.

For more information, read the SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System topics.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
- [IPrimaryMemberFacePlaneIntersectionFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberFacePlaneIntersectionFeatureData.html)
- [IPrimaryMemberPointLengthFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPointLengthFeatureData.html)
- [IPrimaryMemberPathSegmentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPathSegmentFeatureData.html)
- [IPrimaryMemberRefPlaneFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberRefPlaneFeatureData.html)
- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)

## Accessors

- `ICircularPatternFeatureData.StructureSystemToPatternArray`
- `ICornerManagementFolder.GetStructureSystemFolder`
- `IFeature.GetSpecificFeature2`
- `IFeatureManager.GetStructureSystemFolders`
- `ILinearPatternFeatureData.StructureSystemToPatternArray`
- `IMirrorSolidFeatureData.StructureSystemToPatternArray`
