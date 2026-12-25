---
type: property
interface: ICosmosMotionStudyProperties
member: MinStepSize
returns: System.Double
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# ICosmosMotionStudyProperties.MinStepSize

Gets or sets the lower bound of the integration time step.

## Signature

```csharp
System.Double MinStepSize {get; set;}
```

## Return Value

Lower bound of the integration time step

## Remarks

This property is only important if the model has a locked position that the solver is needlessly trying to locate to a very high precision. Setting the parameter to a larger value causes the solver to stop sooner after a locked position is found.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICosmosMotionStudyProperties.MaxStepSize`
