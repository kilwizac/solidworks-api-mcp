---
type: method
interface: IConfiguration
member: IGetExplodeStep
returns: ExplodeStep
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IConfiguration.IGetExplodeStep

Gets a pointer to the specified explode step in the configuration explode step sequence.

## Signature

```csharp
ExplodeStep IGetExplodeStep(System.Int32 ExplodeStepIndex)
```

## Parameters

- `ExplodeStepIndex` (System.Int32): Index number of the explode step in the explode step sequence

## Return Value

Pointer to the explode step

## Remarks

Before calling this method, call IConfiguration::GetNumberOfExplodeSteps to get the number of explode steps in the sequence.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IConfiguration.AddExplodeStep`
- `IConfiguration.DeleteExplodeStep`
- `IConfiguration.GetExplodeStep`
- `IConfiguration.IAddExplodeStep`
