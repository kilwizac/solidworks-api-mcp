---
type: method
interface: IComponent2
member: SetVisibility
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IComponent2.SetVisibility

Sets the visibility state for this component.

## Signature

```csharp
void SetVisibility(System.Int32 State, System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `State` (System.Int32): Visibility state as defined in swComponentVisibilityState_e
- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names; valid only if Config_opt is set to swInConfigurationOpts_e.swSpecifyConfiguration

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.o

## See Also

- `IComponent2.Visible`
- `IComponent2.ISetVisibility`
- `IComponent2.IGetVisibility`
- `IComponent2.GetVisibility`
- `IComponent2.IsHidden`
