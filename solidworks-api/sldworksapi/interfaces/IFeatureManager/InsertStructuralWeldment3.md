---
type: method
interface: IFeatureManager
member: InsertStructuralWeldment3
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2009 SP5
categories: [features]
---

# IFeatureManager.InsertStructuralWeldment3

Obsolete. Superseded by IFeatureManager::InsertStructuralWeldment4.

## Signature

```csharp
Feature InsertStructuralWeldment3(System.String Path, System.Int32 EndCond, System.Double Angle, System.Boolean Merge, System.Object Groups)
```

## Parameters

- `Path` (System.String): Path, filename, and name of the type of structural member to insert
- `EndCond` (System.Int32): End condition as defined in swSOLIDWORKSWeldmentEndCondOptions_e
- `Angle` (System.Double): Angle of rotation of the sketch about the sketch segment
- `Merge` (System.Boolean): True to merge the bodies of the arc segments to the adjacent bodies, false to not
- `Groups` (System.Object): Array of IStructuralMemberGroup

## Return Value

IFeature

## Remarks

Use IFeatureManager::CreateStructuralMemberGroup, IStructuralMemberFeatureData::Groups, or IStructuralMemberFeatureData::IGetGroups to populate the Groups parameter.

## Availability

SOLIDWORKS 2009 SP5, Revision Number 17.5

## Examples

- [Insert Weldment Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VB.htm)
- [Insert Weldment Features (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VBNET.htm)
- [Create Structural-Member Group (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Structural_Member_Group_Example_VB.htm)
- [Create Structural-Member Group (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Structural_Member_Group_Example_VBNET.htm)
- [Create Structural-Member Group (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Structural_Member_Group_Example_CSharp.htm)
- [Insert Weldment Features (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_CSharp.htm)

## See Also

- `IStructuralMemberFeatureData`
- `IStructuralMemberGroup`
