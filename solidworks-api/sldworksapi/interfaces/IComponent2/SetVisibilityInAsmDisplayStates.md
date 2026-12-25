---
type: method
interface: IComponent2
member: SetVisibilityInAsmDisplayStates
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IComponent2.SetVisibilityInAsmDisplayStates

Sets the visibility of this component in the specified assembly display state(s).

## Signature

```csharp
System.Boolean SetVisibilityInAsmDisplayStates(System.Int32 HideComponent, System.Int32 Option, System.Object AssemblyDisplayStateNames)
```

## Parameters

- `HideComponent` (System.Int32): Visibility as defined in swComponentVisibilityState_e
- `Option` (System.Int32): Display state option as defined in swDisplayStateOpts_e
- `AssemblyDisplayStateNames` (System.Object): Array of assembly display state names; valid only if Option is set to swDisplayStateOpts_e.swSpecifyDisplayState

## Return Value

True if visibility successfully set, false if not

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IComponent2.SetReferencedDisplayStates`
- `IComponent2.GetVisibilityInAsmDisplayStates`
