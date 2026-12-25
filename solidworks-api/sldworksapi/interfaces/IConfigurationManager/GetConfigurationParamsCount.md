---
type: method
interface: IConfigurationManager
member: GetConfigurationParamsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents]
---

# IConfigurationManager.GetConfigurationParamsCount

Gets the number of parameters for this configuration.

## Signature

```csharp
System.Int32 GetConfigurationParamsCount(System.String ConfigName)
```

## Parameters

- `ConfigName` (System.String): Name of the configuration

## Return Value

Number of parameters in this configuration

## Remarks

Call this method before calling IConfigurationManager::IGetConfigurationParams.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Configuration Parameters (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Configuration_Parameters_Example_CPlusPlus_COM.htm)

## See Also

- `IConfigurationManager.GetConfigurationParams`
- `IConfigurationManager.ISetConfigurationParams`
- `IConfigurationManager.SetConfigurationParams`
- `IConfigurationManager.ActiveConfiguration`
- `IConfiguration.GetParameterCount`
- `IConfiguration.GetParameters`
- `IConfiguration.IGetParameters`
- `IConfiguration.ISetParameters`
- `IConfiguration.SetParameters`
