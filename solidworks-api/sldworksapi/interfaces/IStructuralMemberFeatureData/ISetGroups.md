---
type: method
interface: IStructuralMemberFeatureData
member: ISetGroups
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP5
categories: [features]
---

# IStructuralMemberFeatureData.ISetGroups

Sets the structural-member groups to use in this structural member.

## Signature

```csharp
void ISetGroups(System.Int32 Count, ref StructuralMemberGroup SegGroups)
```

## Parameters

- `Count` (System.Int32): Number of structural-member groups
- `SegGroups` (StructuralMemberGroup):

  - in-process, unmanaged C++: Pointer to an array of structural-member groups

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

This method works only for features that support groups. A feature supports groups only if IStructuralMemberFeatureData::GetGroupsCount > 0.

Call IFeatureManager::CreateStructuralMemberGroup to create groups.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2009 SP5, Revision Number 17.5

## See Also

- `IStructuralMemberFeatureData.IGetGroups`
- `IStructuralMemberFeatureData.Groups`
- `IStructuralMemberGroup`
