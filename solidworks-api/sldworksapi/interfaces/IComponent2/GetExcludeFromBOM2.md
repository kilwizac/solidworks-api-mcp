---
type: method
interface: IComponent2
member: GetExcludeFromBOM2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies]
---

# IComponent2.GetExcludeFromBOM2

Gets whether this component is excluded from the bills of materials (BOMs) in the specified configurations.

## Signature

```csharp
System.Object GetExcludeFromBOM2(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of the names of configurations in whose BOMs this component is excluded or included; null or Nothing if Config_opt is set to swInConfigurationOpts_e.swAllConfiguration or swInConfigurationOpts_e.swThisConfiguration

## Return Value

Array of values indicating whether this component is:
- excluded (true) from

- or -

- included (false) in

the BOMs of the specified configurations.

## Remarks

This method is valid only for table-based bills of materials; it does not work for Microsoft Excel-based bills of materials.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## See Also

- `IAssemblyDoc.CompConfigProperties6`
- `IComponent2.SetExcludeFromBOM2`
