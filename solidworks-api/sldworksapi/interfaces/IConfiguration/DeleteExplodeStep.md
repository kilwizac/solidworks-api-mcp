---
type: method
interface: IConfiguration
member: DeleteExplodeStep
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IConfiguration.DeleteExplodeStep

Deletes the specified explode step.

## Signature

```csharp
System.Boolean DeleteExplodeStep(System.String ExplodeStepName)
```

## Parameters

- `ExplodeStepName` (System.String): Name of the explode step to delete

## Return Value

True if the explode step was deleted successfully, false if not

## Remarks

This method is valid only for the active configuration.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)

## See Also

- `IConfiguration.AddExplodeStep`
- `IConfiguration.IAddExplodeStep`
- `IConfiguration.GetExplodeStep`
- `IConfiguration.GetNumberOfExplodeSteps`
- `IConfiguration.IGetExplodeStep`
- `IConfiguration.AddRadialExplodeStep`
- `IConfiguration.AddPartExplodeStep`
- `IConfiguration.GetPartExplodeStep`
