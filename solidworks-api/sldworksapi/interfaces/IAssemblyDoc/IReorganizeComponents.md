---
type: method
interface: IAssemblyDoc
member: IReorganizeComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.IReorganizeComponents

Reorganizes an assembly's structure by moving the selected components to the selected assembly or sub-assembly.

## Signature

```csharp
System.Boolean IReorganizeComponents(System.Int32 Count, ref Component2 Source, System.Object Target)
```

## Parameters

- `Count` (System.Int32): Number of components to reorganize
- `Source` (Component2): Array of selected components to more; all of the components must be at the same level in one parent assembly
- `Target` (System.Object): Where to move the components, which can be a top-level assembly or sub-assembly anywhere at any level of the hierarchy

## Return Value

True if the selected components were moved to the selected assembly or sub-assembly, false if not

## Remarks

See the SOLIDWORKS Help for more information about reorganizing components.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAssemblyDoc.ReorganizeComponents`
- `IAssemblyDoc.ReorderComponents`
- `DAssemblyDocEvents_ComponentReorganizeNotifyEventHandler`
