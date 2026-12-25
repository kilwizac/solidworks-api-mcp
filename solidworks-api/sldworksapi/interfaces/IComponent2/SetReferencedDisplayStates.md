---
type: method
interface: IComponent2
member: SetReferencedDisplayStates
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IComponent2.SetReferencedDisplayStates

Sets the specified display state of this component to be referenced by the specified assembly display state(s).

## Signature

```csharp
System.Boolean SetReferencedDisplayStates(System.String ComponentDisplayStateName, System.Int32 Option, System.Object AssemblyDisplayStateNames)
```

## Parameters

- `ComponentDisplayStateName` (System.String): Component display state name
- `Option` (System.Int32): Display state option as defined in swDisplayStateOpts_e
- `AssemblyDisplayStateNames` (System.Object): Array of assembly display state names; valid only if Option is set to swDisplayStateOpts_e.swSpecifyDisplayState

## Return Value

True if component display state referenced successfully, false if not

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IComponent2.GetReferencedDisplayStates`
- `IComponent2.SetVisibilityInAsmDisplayStates`
