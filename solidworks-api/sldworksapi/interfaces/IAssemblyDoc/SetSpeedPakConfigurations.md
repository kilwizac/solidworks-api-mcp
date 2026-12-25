---
type: method
interface: IAssemblyDoc
member: SetSpeedPakConfigurations
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.SetSpeedPakConfigurations

Sets the configurations in the selected subassemblies to which to apply SpeedPak in this assembly.

## Signature

```csharp
System.Boolean SetSpeedPakConfigurations(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e (see Remarks)
- `Config_names` (System.Object): Array of the names of the configurations in the selected subassemblies to which to apply SpeedPak; valid only if Config_opt = swInConfigurationOpts_e.swSpecifyConfiguration (see Remarks)

## Return Value

True if the specified configurations in the selected subassemblies are applied SpeedPak, false if not

## Remarks

Valid option for Config_opt is:
- swInConfigurationOpts_e.swAllConfiguration,
- swInConfigurationOpts_e.swSpecifyConfiguration, or
- swInConfigurationOpts_e.swThisConfiguration

If Config_names = swInConfigurationOpts_e.swAllConfiguration or swInConfigurationOpts_e.swThisConfiguration, then pass Nothing or null.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## See Also

- `IAssemblyDoc.CreateSpeedPak`
- `IAssemblyDoc.SetSpeedPakToParent`
- `IAssemblyDoc.UpdateSpeedPak`
- `IAssemblyDoc.UseSpeedPak`
- `IComponent2.IsSpeedPak`
