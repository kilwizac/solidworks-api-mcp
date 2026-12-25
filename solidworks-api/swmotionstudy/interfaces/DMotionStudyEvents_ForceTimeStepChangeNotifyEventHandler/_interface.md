---
type: event
interface: DMotionStudyEvents_ForceTimeStepChangeNotifyEventHandler
docset: swmotionstudy
deprecated: false
since_version: 2008 SP1
categories: [documents]
---

# DMotionStudyEvents_ForceTimeStepChangeNotifyEventHandler

Fired when a motion study is calculated and there are external forces.

## Signature

```csharp
public delegate System.Int32 DMotionStudyEvents_ForceTimeStepChangeNotifyEventHandler(System.String Force, System.Double Time, ref System.Double ForceMagnitude)
```

## Parameters

- `Force` (System.String): Force name
- `Time` (System.Double): Time
- `ForceMagnitude` (System.Double): New force or torque magnitude

## Remarks

If developing a C++ application, then use swMotionStudyForceTimeStepChangeNotify to register for this notification.

You can implement any force law after catching this event. The return value is a double that specifies the new force or torque magnitude. This event is called at every major time step from ADAMS.

## Availability

SOLIDWORKS 2008 SP01, Revision Number 16.1
