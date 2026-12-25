---
type: method
interface: IDimension
member: GetValue3
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
---

# IDimension.GetValue3

Gets the values of the dimensions in the specified configurations.

## Signature

```csharp
System.Object GetValue3(System.Int32 WhichConfigurations, System.Object Config_names)
```

## Parameters

- `WhichConfigurations` (System.Int32): Configurations in which to get this value as defined in swInConfigurationOpts_e (see Remarks)
- `Config_names` (System.Object): Names of the configurations (see Remarks)

## Return Value

Array of doubles of the dimensions for the specified configurations

## Remarks

The Config_names argument is only used if WhichConfigurations is set to swSpecifyConfiguration. Config_names can contain either a BSTR array or a single BSTR.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Dimension Values in All Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Values_in_All_Configurations_Example_VB.htm)

## See Also

- `IDimension.IGetValue3`
- `IDimension.SetValue3`
- `IDimension.GetUserValueIn`
- `IDimension.GetSystemValue3`
- `IDimension.IGetSystemValue3`
- `IDimension.IGetUserValueIn2`
- `IDimension.ISetUserValueIn3`
- `IDimension.ISetValue3`
- `IDimension.SetSystemValue3`
- `IDimension.SetUserValueIn2`
- `IDimension.ISetSystemValue3`
