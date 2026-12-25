---
type: method
interface: IAssemblyDoc
member: SetComponentSuppression
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP1
categories: [assemblies, core, ui]
---

# IAssemblyDoc.SetComponentSuppression

Suppresses, resolves, or sets to lightweight selected components of this assembly in the active configuration only.

## Signature

```csharp
System.Boolean SetComponentSuppression(System.Int32 State)
```

## Parameters

- `State` (System.Int32): State to set as defined by swComponentSuppressionState_e (see Remarks)

## Return Value

True if the selected components are suppressed, resolved, or set to lightweight, false
if not

## Remarks

Only swComponentSuppressed, swComponentLightweight, or swComponentResolved are valid
values for State. If you specify another value for State, this method does nothing.

This method works on selected components in the active configuration only.

## Availability

SOLIDWORKS 2006 SP1, Revision Number 14

## See Also

- `IAssemblyDoc.LightweightAllResolved`
- `IAssemblyDoc.GetLightWeightComponentCount`
- `IAssemblyDoc.MakeLightWeight`
- `IAssemblyDoc.ResolveAllLightweight`
- `IAssemblyDoc.ResolveAllLightWeightComponents`
- `IAssemblyDoc.ResolveOutOfDateLightWeightComponents`
- `IAssemblyDoc.SetComponentState`
- `IComponent2.GetSuppression`
- `IComponent2.IsSuppressed`
- `IComponent2.SetSuppression2`
