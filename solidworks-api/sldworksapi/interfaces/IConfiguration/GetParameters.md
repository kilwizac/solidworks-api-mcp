---
type: method
interface: IConfiguration
member: GetParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [documents]
---

# IConfiguration.GetParameters

Gets the parameters (suppression state of features, suppression state or visibility of components, dimensions, and so on) for this configuration.

## Signature

```csharp
void GetParameters(out System.Object Params, out System.Object Values)
```

## Parameters

- `Params` (System.Object): Array of the names of the parameters
- `Values` (System.Object): Array of the values of the parameters

## Remarks

The output values may not be accurate if a design table was not added to the model.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IConfiguration.GetParameterCount`
- `IConfiguration.IGetParameters`
- `IConfiguration.ISetParameters`
- `IConfiguration.SetParameters`
- `IConfigurationManager.GetConfigurationParams`
- `IConfigurationManager.GetConfigurationParamsCount`
- `IConfigurationManager.IGetConfigurationParams`
- `IConfigurationManager.ISetConfigurationParams`
- `IConfigurationManager.SetConfigurationParams`
