---
type: method
interface: IDimension
member: SetValue3
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
---

# IDimension.SetValue3

Sets the values of the dimensions in the specified configurations.

## Signature

```csharp
System.Int32 SetValue3(System.Double NewValue, System.Int32 WhichConfigurations, System.Object Config_names)
```

## Parameters

- `NewValue` (System.Double): Value for this dimension in the units of owning document
- `WhichConfigurations` (System.Int32): Configurations in which to set this value as defined in swSetValueInConfiguration_e (see Remarks)
- `Config_names` (System.Object): Names of the configurations for which to set dimension values (see Remarks)

## Return Value

Error code as defined in swSetValueReturnStatus_e

## Remarks

The Config_names argument is only used if WhichConfigurations is set to swSetValue_InSpecificConfigurations and can contain either a BSTR array or a single BSTR.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDimension.GetSystemValue3`
- `IDimension.GetUserValueIn`
- `IDimension.GetValue3`
- `IDimension.IGetSystemValue3`
- `IDimension.IGetUserValueIn2`
- `IDimension.IGetValue3`
- `IDimension.ISetSystemValue3`
- `IDimension.ISetUserValueIn3`
- `IDimension.ISetValue3`
- `IDimension.SetSystemValue3`
- `IDimension.SetUserValueIn2`
