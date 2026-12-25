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

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
- [IPrimaryMemberFacePlaneIntersectionFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberFacePlaneIntersectionFeatureData.html)
- [IPrimaryMemberPointLengthFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPointLengthFeatureData.html)
- [IPrimaryMemberPathSegmentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPathSegmentFeatureData.html)
- [IPrimaryMemberRefPlaneFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberRefPlaneFeatureData.html)
- [ISecondaryMemberBetweenPointsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISecondaryMemberBetweenPointsFeatureData.html)
