---
type: method
interface: IComponent2
member: IGetVisibility
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IComponent2.IGetVisibility

Gets the visibility state for this component.

## Signature

```csharp
System.Int32 IGetVisibility(System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations for this component
- `Config_names` (System.String): Array of configuration names of size Config_count

## Return Value

Array of visibility states of size Config_count

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IComponent2.GetVisibility`
- `IComponent2.SetVisibility`
- `IComponent2.Visible`
- `IAssemblyDoc.SetComponentVisibility`
