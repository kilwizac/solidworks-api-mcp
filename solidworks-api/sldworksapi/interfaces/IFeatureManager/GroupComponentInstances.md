---
type: property
interface: IFeatureManager
member: GroupComponentInstances
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# IFeatureManager.GroupComponentInstances

Gets or sets whether to group the same components in the same configuration in an assembly into a folder in the FeatureManager design tree.

## Signature

```csharp
System.Boolean GroupComponentInstances {get; set;}
```

## Return Value

True to group the same components in the same configuration in an assembly into a folder in the FeatureManager design tree, false to ungroup them

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Group and Ungroup Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Group_Components_Example_CSharp.htm)
- [Group and Ungroup Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Group_Components_Example_VBNET.htm)
- [Group and Ungroup Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Group_Components_Example_VB.htm)

## See Also

- `IAssemblyDoc.UngroupComponents`
- `IAssemblyDoc.ReorderComponents`
- `IAssemblyDoc.ReorganizeComponents`
