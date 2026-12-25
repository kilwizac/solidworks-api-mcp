---
type: property
interface: ICosmosMotionStudyProperties
member: MaxIterations
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# ICosmosMotionStudyProperties.MaxIterations

Gets or sets the maximum number of times the numeric integrator iterates in the search for a solution for a given step.

## Signature

```csharp
System.Int32 MaxIterations {get; set;}
```

## Return Value

Maximum number of times the numeric integrator iterates in the search for a solution for a given step

## Remarks

If the solver exceeds this limit, a convergence failure is recorded. The solver then quarters the last time step taken and integrates again. If four consecutive failures are recorded, there solver stops and displays information on the probable cause. The default is 25 and should not be changed.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
