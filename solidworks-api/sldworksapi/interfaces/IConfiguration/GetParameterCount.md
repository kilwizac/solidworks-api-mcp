---
type: method
interface: IConfiguration
member: GetParameterCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [documents]
---

# IConfiguration.GetParameterCount

Gets the number of parameters for this configuration.

## Signature

```csharp
System.Int32 GetParameterCount()
```

## Return Value

Number of parameters

## Remarks

Call this method before calling IConfiguration::IGetParameters.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IConfiguration.GetParameters`
- `IConfiguration.ISetParameters`
- `IConfiguration.SetParameters`
- `IConfigurationManager.GetConfigurationParams`
- `IConfigurationManager.GetConfigurationParamsCount`
- `IConfigurationManager.IGetConfigurationParams`
- `IConfigurationManager.ISetConfigurationParams`
- `IConfigurationManager.SetConfigurationParams`
