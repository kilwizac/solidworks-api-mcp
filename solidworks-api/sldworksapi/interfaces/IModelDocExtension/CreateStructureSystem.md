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

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
- [IPrimaryMemberFacePlaneIntersectionFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberFacePlaneIntersectionFeatureData.html)
- [IPrimaryMemberPointLengthFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPointLengthFeatureData.html)
- [IPrimaryMemberPathSegmentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPathSegmentFeatureData.html)
- [IPrimaryMemberRefPlaneFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberRefPlaneFeatureData.html)
- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
