---
type: method
interface: IConfiguration
member: GetNumberOfExplodeSteps
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IConfiguration.GetNumberOfExplodeSteps

Gets the number of explode steps for this configuration.

## Signature

```csharp
System.Int32 GetNumberOfExplodeSteps()
```

## Return Value

Number of explode steps on this configuration

## Remarks

Call this method before calling IConfiguration::GetExplodeStep or IConfiguration::IGetExplodeStep.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IConfiguration.AddExplodeStep`
- `IConfiguration.DeleteExplodeStep`
- `IConfiguration.IAddExplodeStep`
- `IConfiguration.AddRadialExplodeStep`
