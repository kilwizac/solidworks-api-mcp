---
type: method
interface: IConfigurationManager
member: IGetConfigurationParams
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents]
---

# IConfigurationManager.IGetConfigurationParams

Gets the parameters for this configuration.

## Signature

```csharp
System.Boolean IGetConfigurationParams(System.String ConfigName, System.Int32 ParamCount, out System.String ParamNames, out System.String ParamValues)
```

## Parameters

- `ConfigName` (System.String): Name of the configuration
- `ParamCount` (System.Int32): Number of parameters for this configuration
- `ParamNames` (System.String):

  - in-process, unmanaged C++: Pointer to an an array of the names of the parameters for this configuration of size ParamCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `ParamValues` (System.String):

  - in-process, unmanaged C++: Pointer to an array of values of the parameters for this configuration of size ParamCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

True if successful in getting the names and values of the parameters for this configuration, false if unsuccessful

## Remarks

Call IConfgurationManager::GetConfigurationParamsCount before calling this method to get the value for ParamCount.

The output values may not be accurate if a design table was not added to the model.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Configuration Parameters (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Configuration_Parameters_Example_CPlusPlus_COM.htm)

## See Also

- `IConfigurationManager.GetConfigurationParams`
- `IConfigurationManager.ISetConfigurationParams`
- `IConfigurationManager.SetConfigurationParams`
- `IConfigurationManager.ActiveConfiguration`
- `IConfiguration.SetParameters`
- `IConfiguration.ISetParameters`
- `IConfiguration.IGetParameters`
- `IConfiguration.GetParameters`
- `IConfiguration.GetParameterCount`
