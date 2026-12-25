---
type: method
interface: IComponent2
member: ISetVisibility
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IComponent2.ISetVisibility

Sets the visibility state for this component.

## Signature

```csharp
void ISetVisibility(System.Int32 State, System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `State` (System.Int32): Visibility state as defined in swComponentVisibilityState_e
- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations for this component
- `Config_names` (System.String): Array of configuration names of size Config_count

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IComponent2.Visible`
- `IComponent2.SetVisibility`
- `IComponent2.GetVisibility`
- `IComponent2.IGetVisibility`
- `IComponent2.IsHidden`
