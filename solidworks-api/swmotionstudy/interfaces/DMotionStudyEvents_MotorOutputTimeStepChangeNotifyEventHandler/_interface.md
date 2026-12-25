---
type: event
interface: DMotionStudyEvents_MotorOutputTimeStepChangeNotifyEventHandler
docset: swmotionstudy
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# DMotionStudyEvents_MotorOutputTimeStepChangeNotifyEventHandler

Fired at every integrator or output time step when a motion simulation is occurring and external motors exist.

## Signature

```csharp
public delegate System.Int32 DMotionStudyEvents_MotorOutputTimeStepChangeNotifyEventHandler(System.Double Time, System.Object MotorNames, System.Object Position, System.Object Velocity, System.Object Acceleration, System.Object ForceOrTorque, ref System.Object MotorValue)
```

## Parameters

- `Time` (System.Double): Output time when the event is fired
- `MotorNames` (System.Object): Array of strings containing the names of the external motors
- `Position` (System.Object): Array of doubles indicating the position of each external motor; the order of these valeus corresponds to the order of the names of MotorNames
- `Velocity` (System.Object): Array of doubles indicating the velocity of each external motor; the order of these values corresponds to the order of the names in MotorNames
- `Acceleration` (System.Object): Array of doubles indicating the acceleration of each external motor; the order of these values corresponds to the order of the names in MotorNames
- `ForceOrTorque` (System.Object): Array of doubles indicating if an external motor is a linear motor (force) or a rotary motor (torque); the order of these values corresponds to the order of the names in MotorNames
- `MotorValue` (System.Object): Array of doubles indicating the value of the motor (position, velocity, or acceleration) at the next output time step; these values are used internally for doing interpolation during the integrator time steps; the order of these values corresponds to the order of the names in MotorNames

## Remarks

When the motion simulation is occurring, the solver takes two types of time steps:
- integrator
- output

Integrator time steps are taken during the solve; thus, it is not guaranteed that the solver will actually converge at that step. Output time steps are taken after the solver has converged. By default, the MotorOutputTimeStepChangeNotify event is fired at integrator time steps. If you want to fire this event at output time steps, then set IMotionStudy::SetFireOutputTimeStepEvents to true.

If developing a C++ application, then use swMotionStudyMotorOutputTimeStepChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Fire Events for External Output Time Step Changes (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_CSharp.htm)
- [Fire Events for External Output Time Step Changes (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VBNET.htm)
- [Fire Events for External Output Time Step Changes (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VB.htm)
