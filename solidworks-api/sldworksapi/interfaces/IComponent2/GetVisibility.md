---
type: method
interface: IComponent2
member: GetVisibility
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IComponent2.GetVisibility

Gets the visibility state for this component.

## Signature

```csharp
System.Object GetVisibility(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of the configuration names for this component; valid only if Config_opt is set to swInConfigurationOpts_e.swSpecifyConfiguration

## Return Value

Array of the visibility states for this component

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IComponent2.IGetVisibility`
- `IComponent2.SetVisibility`
- `IComponent2.ISetVisibility`
- `IComponent2.Visible`
