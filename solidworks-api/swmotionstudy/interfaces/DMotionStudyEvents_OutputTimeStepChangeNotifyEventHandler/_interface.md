---
type: event
interface: DMotionStudyEvents_OutputTimeStepChangeNotifyEventHandler
docset: swmotionstudy
deprecated: false
since_version: 2011 SP0
categories: [documents]
---

# DMotionStudyEvents_OutputTimeStepChangeNotifyEventHandler

Fired at every integrator or output time step when a motion simulation is occurring.

## Signature

```csharp
public delegate System.Int32 DMotionStudyEvents_OutputTimeStepChangeNotifyEventHandler(System.Double Time)
```

## Parameters

- `Time` (System.Double): Output time when the event is fired

## Remarks

When the motion simulation is occurring, the solver takes two types of time steps:
- integrator
- output

Integrator time steps are taken during the solve; thus, it is not guaranteed that the solver will actually converge at that step. Output time steps are taken after the solver has converged. By default, the OutputTimeStepChangeNotify event is fired at integrator time steps. If you want to fire this event at output time steps, then set IMotionStudy::SetFireOutputTimeStepEvents to true.

If developing a C++ application, then use swMotionStudyOutputTimeStepChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Fire Events for External Output Time Step Changes (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_CSharp.htm)
- [Fire Events for External Output Time Step Changes (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VBNET.htm)
- [Fire Events for External Output Time Step Changes (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VB.htm)
