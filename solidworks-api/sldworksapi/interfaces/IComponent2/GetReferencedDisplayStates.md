---
type: method
interface: IComponent2
member: GetReferencedDisplayStates
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IComponent2.GetReferencedDisplayStates

Gets the display states of this component that are referenced by the specified assembly display state(s).

## Signature

```csharp
System.Object GetReferencedDisplayStates(System.Int32 AssemblyDisplayStateOption, System.Object AssemblyDisplayStateNames)
```

## Parameters

- `AssemblyDisplayStateOption` (System.Int32): Display state option as defined in swDisplayStateOpts_e
- `AssemblyDisplayStateNames` (System.Object): Array of assembly display state names; valid only if AssemblyDisplayStateOption is set to swDisplayStateOpts_e.swSpecifyDisplayState

## Return Value

Array of referenced display state names

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IComponent2.SetReferencedDisplayStates`
- `IComponent2.GetVisibilityInAsmDisplayStates`
