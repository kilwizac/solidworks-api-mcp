---
type: event
interface: DMotionStudyEvents_ForceOutputTimeStepChangeNotifyEventHandler
docset: swmotionstudy
deprecated: false
since_version: 2011 SP0
categories: [documents]
---

# DMotionStudyEvents_ForceOutputTimeStepChangeNotifyEventHandler

Fired at every integrator or output time step when a motion simulation is occurring and external forces exist.

## Signature

```csharp
public delegate System.Int32 DMotionStudyEvents_ForceOutputTimeStepChangeNotifyEventHandler(System.Double Time, System.Object ForceNames, System.Object Displacement, System.Object Velocity, System.Object Acceleration, System.Object ForceOrTorque, ref System.Object ForceTorqueValue)
```

## Parameters

- `Time` (System.Double): Output time when the event is fired
- `ForceNames` (System.Object): Array of strings containing the names of the external forces
- `Displacement` (System.Object): Array of doubles indicating the position of each external force; the order of these values corresponds to the order of the names in ForceNames
- `Velocity` (System.Object): Array of doubles indicating the velocity of each external force; the order of these values corresponds to the order of the names in ForceNames
- `Acceleration` (System.Object): Array of doubles indicating the acceleration of each external force; the order of these values corresponds to the order of the names in ForceNames
- `ForceOrTorque` (System.Object): Array of doubles indicating if an external force is a linear force or a rotary force (torque); the order of these values corresponds to the order of the names in ForceNames
- `ForceTorqueValue` (System.Object): Array of doubles indicating the value of the force (position, velocity, or acceleration) at the next output time step; these values are used internally for doing interpolation during the integrator time steps; the order of these values corresponds to the order of the names in ForceNames

## Remarks

When the motion simulation is occurring, the solver takes two types of time steps:
- integrator
- output

Integrator time steps are taken during the solve; thus, it is not guaranteed that the solver will actually converge at that step. Output time steps are taken after the solver has converged. By default, the ForceOutputTimeStepChangeNotify event is fired at integrator time steps. If you want to fire this event at output time steps, then set IMotionStudy::SetFireOutputTimeStepEvents to true.

If developing a C++ application, then use swMotionStudyForceOutputTimeStepChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Fire Events for External Output Time Step Changes (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_CSharp.htm)
- [Fire Events for External Output Time Step Changes (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VBNET.htm)
- [Fire Events for External Output Time Step Changes (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VB.htm)
