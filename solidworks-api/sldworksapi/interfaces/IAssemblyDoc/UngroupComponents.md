---
type: method
interface: IAssemblyDoc
member: UngroupComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.UngroupComponents

Ungroups the grouped components in the selected folder in the FeatureManager design tree.

## Signature

```csharp
System.Boolean UngroupComponents()
```

## Return Value

True if the grouped components in the selected folder in the FeatureManager design tree are ungrouped, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Group and Ungroup Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Group_Components_Example_CSharp.htm)
- [Group and Ungroup Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Group_Components_Example_VBNET.htm)
- [Group and Ungroup Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Group_Components_Example_VB.htm)

## See Also

- `IFeatureManager.GroupComponentInstances`
- `IAssemblyDoc.ReorderComponents`
- `IAssemblyDoc.ReorganizeComponents`
