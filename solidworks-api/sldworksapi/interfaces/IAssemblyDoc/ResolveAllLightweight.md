---
type: method
interface: IAssemblyDoc
member: ResolveAllLightweight
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP1
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ResolveAllLightweight

Resolves all lightweight child components of the selected components

## Signature

```csharp
System.Boolean ResolveAllLightweight()
```

## Return Value

True if all lightweight child components of the selected components are resolved, false if not

## Remarks

If no components are selected, then this method is applied to this assembly document.

Suppressed components are ignored.

## Availability

SOLIDWORKS SP1, Revision Number 14

## See Also

- `IAssemblyDoc.GetLightWeightComponentCount`
- `IAssemblyDoc.LightweightAllResolved`
- `IAssemblyDoc.MakeLightWeight`
- `IAssemblyDoc.ResolveAllLightWeightComponents`
- `IAssemblyDoc.ResolveOutOfDateLightWeightComponents`
- `IAssemblyDoc.SetComponentState`
- `IAssemblyDoc.SetComponentSuppression`
- `IAssemblyDoc.SelectiveOpen`
