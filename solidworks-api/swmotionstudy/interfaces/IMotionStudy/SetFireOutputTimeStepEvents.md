---
type: method
interface: IMotionStudy
member: SetFireOutputTimeStepEvents
returns: void
docset: swmotionstudy
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# IMotionStudy.SetFireOutputTimeStepEvents

Sets whether output time step change events are fired at output time steps or integrator time steps.

## Signature

```csharp
void SetFireOutputTimeStepEvents(System.Boolean FireOutputEvents)
```

## Parameters

- `FireOutputEvents` (System.Boolean): True if output time step change events are fired at output time steps; false if output time step change events are fired at integrator time steps

## Remarks

By default, these output time step change events are fired at integrator time steps:
- ForceOutputTimeStepChangeNotify event
- MotorOutputTimeStepChangeNotify event
- OutputTimeStepChangeNotify event

If you want to fire these events at output time steps, then set this method to true.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Fire Events for External Output Time Step Changes (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_CSharp.htm)
- [Fire Events for External Output Time Step Changes (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VBNET.htm)
- [Fire Events for External Output Time Step Changes (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VB.htm)

## See Also

- `IMotionStudy.GetFireOutputTimeStepEvents`
