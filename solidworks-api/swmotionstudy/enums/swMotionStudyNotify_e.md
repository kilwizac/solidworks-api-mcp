---
type: enum
name: swMotionStudyNotify_e
docset: swmotionstudy
member_count: 9
categories: [constants]
---

# swMotionStudyNotify_e

To receive notifications, a DLL application must register for the notifications by object type. This registration must be done for each instance of a particular object.

## Values

| Member | Value | Description |
|---|---|---|
| `swMotionStudyForceOutputTimeStepChangeNotify` | 7 | ForceOutputTimeStepChangeNotify |
| `swMotionStudyForceTimeStepChangeNotify` | 2 | ForceTimeStepChangeNotify |
| `swMotionStudyMotorOutputTimeStepChangeNotify` | 4 | MotorOutputTimeStepChangeNotify |
| `swMotionStudyMotorTimeStepChangeNotify` | 1 | MotorTimeStepChangeNotify |
| `swMotionStudyOutputTimeStepChangeNotify` | 9 | OutputTimeStepChangeNotify |
| `swMotionStudyPartCollideNotify` | 3 | PartCollideNotify |
| `swMotionStudySpecialEventNotify` | 8 | SpecialMotionEventNotify |
| `swMotionStudyStartCalculateNotify` | 5 | StartCalculateNotify |
| `swMotionStudyStopCalculateNotify` | 6 | StopCalculateNotify |

## Remarks

If developing a C++ application, use the previously listed enumerators to register for notifications for these IMotionStudy events.
