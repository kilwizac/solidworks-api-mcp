---
type: method
interface: IDimension
member: ISetValue3
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
---

# IDimension.ISetValue3

Sets the values of the dimensions in the specified configurations.

## Signature

```csharp
System.Int32 ISetValue3(System.Double NewValue, System.Int32 WhichConfigurations, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `NewValue` (System.Double): Value for this dimension in the units of the owning document
- `WhichConfigurations` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of configurations in which to set this value as defined in swSetValueInConfiguration_e (see Remarks)

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `Config_count` (System.Int32): Number of configurations for which to set dimension values (see Remarks)
- `Config_names` (System.String):

  - in-process, unmanaged C++: Pointer to an array of strings of the names of the configurations for which to set dimension values (see Remarks)

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

Error code as defined in swSetValueReturnStatus_e

## Remarks

The Config_count and Config_names arguments are only used if whichConfigurations is set to swSetValue_InSpecificConfigurations. Config_names can contain either a BSTR array or a single BSTR.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDimension.GetSystemValue3`
- `IDimension.GetUserValueIn`
- `IDimension.GetValue3`
- `IDimension.IGetSystemValue3`
- `IDimension.IGetValue3`
- `IDimension.ISetSystemValue3`
- `IDimension.ISetUserValueIn3`
- `IDimension.SetSystemValue3`
- `IDimension.SetUserValueIn2`
- `IDimension.SetValue3`
