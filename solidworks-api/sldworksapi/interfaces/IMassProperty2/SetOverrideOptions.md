---
type: method
interface: IMassProperty2
member: SetOverrideOptions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassProperty2.SetOverrideOptions

Sets the mass property override options for the selected bodies/components.

## Signature

```csharp
System.Boolean SetOverrideOptions(System.Object Options, System.Int32 Config_option, System.Object Config_names)
```

## Parameters

- `Options` (System.Object): IMassPropertyOverrideOptions
- `Config_option` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names; valid only if Config_option = swInConfigurationOpts_e.swSpecifyConfiguration

## Return Value

True if the mass property override options are set successfully, false if not

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMassProperty2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMassProperty2.html)

## See Also

- `IMassProperty2.GetOverrideOptions`
