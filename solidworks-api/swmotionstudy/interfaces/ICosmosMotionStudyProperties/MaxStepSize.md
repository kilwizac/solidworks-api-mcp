---
type: property
interface: ICosmosMotionStudyProperties
member: MaxStepSize
returns: System.Double
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# ICosmosMotionStudyProperties.MaxStepSize

Gets or sets the upper bound of the integration time step.

## Signature

```csharp
System.Double MaxStepSize {get; set;}
```

## Return Value

Upper bound of the integration time step

## Remarks

This property is only important if the solver is missing short-lived events, such as impacts. It should be set to the same order as the short-lived events. Integration time can be much longer because the solver cannot move forward as fast.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICosmosMotionStudyProperties.MinStepSize`
