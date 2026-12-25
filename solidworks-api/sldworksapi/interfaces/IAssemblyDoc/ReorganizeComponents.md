---
type: method
interface: IAssemblyDoc
member: ReorganizeComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ReorganizeComponents

Reorganizes an assembly's structure by moving the selected components to the selected assembly or sub-assembly.

## Signature

```csharp
System.Boolean ReorganizeComponents(System.Object Source, System.Object Target)
```

## Parameters

- `Source` (System.Object): Array of selected components to more; all of the components must be at the same level in one parent assembly
- `Target` (System.Object): Where to move the components, which can be a top-level assembly or sub-assembly anywhere at any level of the hierarchy

## Return Value

True if the selected components were moved to the selected assembly or sub-assembly, false if not

## Remarks

See SOLIDWORKS Help for more information about reorganizing components and restructuring assemblies.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Reorganize Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Reorganize_Components_Example_VB.htm)

## See Also

- `IAssemblyDoc.IReorganizeComponents`
- `IAssemblyDoc.ReorderComponents`
- `DAssemblyDocEvents_ComponentReorganizeNotifyEventHandler`
- `IFeatureManager.GroupComponentInstances`
- `IAssemblyDoc.UngroupComponents`
