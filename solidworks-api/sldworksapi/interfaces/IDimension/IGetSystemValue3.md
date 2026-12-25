---
type: method
interface: IDimension
member: IGetSystemValue3
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
---

# IDimension.IGetSystemValue3

Gets the value of the current dimension in system units in the named configuration.

## Signature

```csharp
System.Double IGetSystemValue3(System.Int32 WhichConfigurations, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `WhichConfigurations` (System.Int32): Configurations to get this value from as defined by swInConfigurationOpts_e (see Remarks)
- `Config_count` (System.Int32): Number of configurations (see Remarks)
- `Config_names` (System.String): Names of the configuration (see Remarks)

## Return Value

Value in system units

## Remarks

The Config_count and Config_names arguments are only used if WhichConfigurations is set to swSpecifyConfiguration.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDimension.GetSystemValue3`
- `IDimension.IGetUserValueIn2`
- `IDimension.SetSystemValue3`
- `IDimension.SetUserValueIn2`
- `IDimension.ISetSystemValue3`
- `IDimension.GetUserValueIn`
- `IDimension.GetValue3`
- `IDimension.IGetValue3`
- `IDimension.ISetValue3`
- `IDimension.SetValue3`
- `IDimension.ISetUserValueIn3`
