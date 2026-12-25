---
type: method
interface: IConfigurationManager
member: GetConfigurationParams
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents]
---

# IConfigurationManager.GetConfigurationParams

Gets the parameters for this configuration.

## Signature

```csharp
System.Boolean GetConfigurationParams(System.String ConfigName, out System.Object Params, out System.Object Values)
```

## Parameters

- `ConfigName` (System.String): Name of the configuration
- `Params` (System.Object): Array of the names of the parameters for this configuration
- `Values` (System.Object): Array of values of the parameters for this configuration

## Return Value

True if successful in getting the names and values of the parameters for this configuration, false if unsuccessful

## Remarks

The output values may not be accurate if a design table was not added to the model.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Extract Configuration-specific Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Extract_Configuration-Specific_Parameters_Example_VB.htm)

## See Also

- `IConfigurationManager.IGetConfigurationParams`
- `IConfigurationManager.GetConfigurationParamsCount`
- `IConfigurationManager.SetConfigurationParams`
- `IConfigurationManager.ISetConfigurationParams`
- `IConfigurationManager.ActiveConfiguration`
- `IConfiguration.GetParameters`
- `IConfiguration.IGetParameters`
- `IConfiguration.ISetParameters`
- `IConfiguration.SetParameters`
- `IConfiguration.GetParameterCount`
