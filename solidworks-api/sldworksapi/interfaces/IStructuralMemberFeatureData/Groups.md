---
type: property
interface: IStructuralMemberFeatureData
member: Groups
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP5
categories: [features]
readonly: false
---

# IStructuralMemberFeatureData.Groups

Gets or sets the groups to use in this structural member.

## Signature

```csharp
System.Object Groups {get; set;}
```

## Return Value

Array of IStructuralMemberGroup objects

## Remarks

This method works only for features that support groups. A feature supports groups only if IStructuralMemberFeatureData::GetGroupsCount > 0.

Call IFeatureManager::CreateStructuralMemberGroup to create groups.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2009 SP5, Revision Number 17.5

## Examples

- [Insert Structural Weldment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_CSharp.htm)
- [Insert Structural Weldment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VBNET.htm)
- [Insert Structural Weldment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VB.htm)
- [Create Structural-Member Group (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Structural_Member_Group_Example_VB.htm)
- [Create Structural-Member Group (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Structural_Member_Group_Example_VBNET.htm)
- [Create Structural-Member Group (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Structural_Member_Group_Example_CSharp.htm)

## See Also

- `IStructuralMemberFeatureData.IGetGroups`
- `IStructuralMemberFeatureData.ISetGroups`
- `IStructuralMemberGroup`
