---
type: method
interface: IComponent2
member: GetVisibilityInAsmDisplayStates
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IComponent2.GetVisibilityInAsmDisplayStates

Gets the visibilities of this component in the specified assembly display state(s).

## Signature

```csharp
System.Object GetVisibilityInAsmDisplayStates(System.Int32 AssemblyDisplayStateOption, System.Object AssemblyDisplayStateNames)
```

## Parameters

- `AssemblyDisplayStateOption` (System.Int32): Display state option as defined in swDisplayStateOpts_e
- `AssemblyDisplayStateNames` (System.Object): Array of assembly display state names; valid only if AssemblyDisplayStateOption is set to swDisplayStateOpts_e.swSpecifyDisplayState

## Return Value

Array of visibilities as defined in swComponentVisibilityState_e

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IComponent2.GetReferencedDisplayStates`
- `IComponent2.SetVisibilityInAsmDisplayStates`
