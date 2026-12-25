---
type: method
interface: IDimension
member: IGetValue3
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
---

# IDimension.IGetValue3

Gets the values of the dimensions in the specified configurations.

## Signature

```csharp
System.Double IGetValue3(System.Int32 WhichConfigurations, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `WhichConfigurations` (System.Int32): Configurations in which to get this value as defined in swInConfigurationOpts_e (see Remarks)
- `Config_count` (System.Int32): Number of configurations (see Remarks)
- `Config_names` (System.String):

  - in-process, unmanaged C++: Pointer to an array of the names of the configurations of size Config_count (see Remarks)

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

- in-process, unmanaged C++: Pointer to an array of values of the dimensions for the specified configurations of size Config_count (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The Config_count and Config_names arguments are only used if WhichConfigurations is set to swSpecifyConfiguration.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDimension.SetValue3`
- `IDimension.GetValue3`
- `IDimension.GetSystemValue3`
- `IDimension.GetUserValueIn`
- `IDimension.IGetSystemValue3`
- `IDimension.IGetUserValueIn2`
- `IDimension.ISetSystemValue3`
- `IDimension.ISetUserValueIn3`
- `IDimension.ISetValue3`
- `IDimension.SetSystemValue3`
