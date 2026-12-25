---
type: method
interface: IAssemblyDoc
member: LightweightAllResolved
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP1
categories: [assemblies, core, ui]
---

# IAssemblyDoc.LightweightAllResolved

Sets to lightweight all resolved child components of the selected components.

## Signature

```csharp
System.Boolean LightweightAllResolved()
```

## Return Value

True if all child components of the selected components are set to lightweight, false if not

## Remarks

If no components are selected, then this method is applied to this assembly document.

Suppressed components are ignored.

## Availability

SOLIDWORKS 2006 SP1, Revision Number 14

## See Also

- `IAssemblyDoc.GetLightWeightComponentCount`
- `IAssemblyDoc.ResolveAllLightweight`
- `IAssemblyDoc.ResolveAllLightWeightComponents`
- `IAssemblyDoc.ResolveOutOfDateLightWeightComponents`
- `IAssemblyDoc.SetComponentState`
- `IComponent2.GetSuppression`
- `IComponent2.SetSuppression2`
- `IAssemblyDoc.MakeLightWeight`
- `IAssemblyDoc.SelectiveOpen`
