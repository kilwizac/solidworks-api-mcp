---
type: method
interface: IAssemblyDoc
member: ResolveOutOfDateLightWeightComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ResolveOutOfDateLightWeightComponents

Resolves the selected out-of-date lightweight component, and any out-of-date lightweight sub-components, in the assembly.

## Signature

```csharp
System.Boolean ResolveOutOfDateLightWeightComponents()
```

## Return Value

True if out-of-date components are resolved, false if not

## Remarks

You must select a lightweight component before using this method. If the lightweight component and any of its lightweight subcomponents are out-of-date, then this method resolves them. If your selection is invalid, then this method returns false.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `IAssemblyDoc.GetLightWeightComponentCount`
- `IAssemblyDoc.LightweightAllResolved`
- `IAssemblyDoc.MakeLightWeight`
- `IAssemblyDoc.ResolveAllLightweight`
- `IAssemblyDoc.ResolveAllLightWeightComponents`
- `IAssemblyDoc.SetComponentSuppression`
- `IAssemblyDoc.SelectiveOpen`
