---
type: interface
interface: IPrimaryMemberRefPlaneFeatureData
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IPrimaryMemberRefPlaneFeatureData

Allows access to a structure system member created along the intersection of two or more planes.

## Remarks

The number of members created = (IPrimaryMemberRefPlaneFeatureData::GetReferenceAxes * IPrimaryMemberRefPlaneFeatureData::GetReferenceLocations)

See the IStructureSystemFolder Remarks.

For more information, see the SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > PrimaryMember PropertyManager topic.

## Availability

Listed as new in SOLIDWORKS 2022 SP0 by the release notes.

## Examples

- [Create Reference Plane Structure System Member (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ref_Plane_SSMember_Example_VBNET.htm)
- [Create Reference Plane Structure System Member (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ref_Plane_SSMember_Example_CSharp.htm)
- [Example on the help page of IPrimaryMemberRefPlaneFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberRefPlaneFeatureData.html)

## Accessors

- `IPrimaryStructuralMemberFeatureData`
- `IStructureSystemMemberFeatureData`
