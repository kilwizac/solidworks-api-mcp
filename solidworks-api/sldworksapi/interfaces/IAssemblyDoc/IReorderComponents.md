---
type: method
interface: IAssemblyDoc
member: IReorderComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP2
categories: [assemblies, core, ui]
---

# IAssemblyDoc.IReorderComponents

Moves components to a different location in the FeatureManager tree.

## Signature

```csharp
System.Boolean IReorderComponents(System.Int32 Count, ref Component2 Source, System.Object Target, System.Int32 Where)
```

## Parameters

- `Count` (System.Int32): Number of items in the Source array
- `Source` (Component2): Array of the components to move
- `Target` (System.Object): Target component or folder feature to which to move the components
- `Where` (System.Int32): Where to move the components as defined in swReorderComponentsWhere_e

## Return Value

True if the components were moved, false if not

## Remarks

The Source argument contains the components to reorder in the FeatureManager tree.

The order of the items in the array will be the order that the components appear after the reorder occurs. The components can only be moved within the same component of the model; you cannot move a component from a subassembly into the top level assembly.

The Where argument indicates where the Source should be moved relative to the Target as defined by swReorderComponentsWhere_e. If the target is a feature, but not a folder feature, this method takes no action and returns false. Only folders that occur within the components section of the Assembly FeatureManager tree can be used; a folder that is among the body features will not be accepted. If the Where argument is specified as one of the two folder-related values, but the Target is a component, the method uses swReorderComponents_After.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2

## See Also

- `IAssemblyDoc.ReorderComponents`
- `IPartDoc.ReorderFeature`
