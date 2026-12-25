---
type: method
interface: IMotionStudy
member: GetFireOutputTimeStepEvents
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# IMotionStudy.GetFireOutputTimeStepEvents

Gets whether output time step change events are fired at output time steps or integrator time steps.

## Signature

```csharp
System.Boolean GetFireOutputTimeStepEvents()
```

## Return Value

True if output time step change events are fired at output time steps; false if output time step change events are fired at integrator time steps

## Remarks

By default, these output time step change events are fired at integrator time steps:
- ForceOutputTimeStepChangeNotify event
- MotorOutputTimeStepChangeNotify event
- OutputTimeStepChangeNotify event

If you want to fire these events at output time steps, then set IMotionStudy::SetFireOutputTimeStepEvents to true.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
