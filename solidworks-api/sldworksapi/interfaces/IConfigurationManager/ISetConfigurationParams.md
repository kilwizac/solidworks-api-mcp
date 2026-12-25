---
type: method
interface: IConfigurationManager
member: ISetConfigurationParams
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [documents]
---

# IConfigurationManager.ISetConfigurationParams

Sets the parameters for this configuration.

## Signature

```csharp
System.Boolean ISetConfigurationParams(System.String ConfigName, System.Int32 ParamCount, ref System.String ParamNames, ref System.String ParamValues)
```

## Parameters

- `ConfigName` (System.String): Name of the configuration
- `ParamCount` (System.Int32): Number of parameters
- `ParamNames` (System.String):

  - in-process, unmanaged C++: Pointer to an array of the names of the parameters for this configuration of size ParamCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `ParamValues` (System.String):

  - in-process, unmanaged C++: Pointer to an array of values for the parameters for this configuration of size ParamCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

True if the names and values of the parameters for this configuration are set, false
if unsuccessful

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3

## See Also

- `IConfigurationManager.GetConfigurationParams`
- `IConfigurationManager.GetConfigurationParamsCount`
- `IConfigurationManager.IGetConfigurationParams`
- `IConfigurationManager.SetConfigurationParams`
- `IConfigurationManager.ActiveConfiguration`
- `IConfiguration.SetParameters`
- `IConfiguration.ISetParameters`
- `IConfiguration.IGetParameters`
- `IConfiguration.GetParameters`
- `IConfiguration.GetParameterCount`
