---
type: method
interface: IAssemblyDoc
member: ISetComponentVisibility
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ISetComponentVisibility

Hides or shows the selected component in the specified configurations in this assembly document.

## Signature

```csharp
void ISetComponentVisibility(System.Boolean Visibility, System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Visibility` (System.Boolean): True to show the selected component, false to hide it
- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations for the component
- `Config_names` (System.String): Array of the names of the configurations for the component

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## See Also

- `IComponent2.GetVisibility`
- `IComponent2.ISetVisibility`
- `IComponent2.Visible`
- `IComponent2.SetVisibility`
