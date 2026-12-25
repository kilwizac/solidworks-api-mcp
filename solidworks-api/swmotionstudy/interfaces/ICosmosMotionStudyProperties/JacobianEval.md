---
type: property
interface: ICosmosMotionStudyProperties
member: JacobianEval
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# ICosmosMotionStudyProperties.JacobianEval

Gets or sets how often the simulation engine's Jacobian matrix is updated.

## Signature

```csharp
System.Int32 JacobianEval {get; set;}
```

## Return Value

How often, in percent, the simulation engine's Jacobian matrix is updated

## Remarks

At 100%, the Jacobian is updated at every integration time step. At 50% the Jacobian is updated at every other integration time step. This value impacts models that contain intermittent curve/curve contact. The higher the value, the better the simulation accuracy. However, the higher the value, the greater the impact in the overall simulation time.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
