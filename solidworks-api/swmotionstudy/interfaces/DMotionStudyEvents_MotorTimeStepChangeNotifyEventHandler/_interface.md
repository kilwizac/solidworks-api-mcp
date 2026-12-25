---
type: event
interface: DMotionStudyEvents_MotorTimeStepChangeNotifyEventHandler
docset: swmotionstudy
deprecated: false
since_version: 2008 SP1
categories: [documents]
---

# DMotionStudyEvents_MotorTimeStepChangeNotifyEventHandler

Fired when a motion study is calculated and there are external motors.

## Signature

```csharp
public delegate System.Int32 DMotionStudyEvents_MotorTimeStepChangeNotifyEventHandler(System.String Motor, System.Double Time, ref System.Double MotorSpeed)
```

## Parameters

- `Motor` (System.String): Motor name
- `Time` (System.Double): Time
- `MotorSpeed` (System.Double): New motor speed

## Remarks

If developing a C++ application, then use swMotionStudyMotorTimeStepChangeNotify to register for this notification.

You can implement any motion law after catching this event. The return value is a double that specifies the new motor speed. This event is called at every major time step from ADAMS.

## Availability

SOLIDWORKS 2008 SP01, Revision Number 16.1
