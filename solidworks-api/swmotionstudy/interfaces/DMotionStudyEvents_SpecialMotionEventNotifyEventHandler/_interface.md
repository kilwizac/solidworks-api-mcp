---
type: event
interface: DMotionStudyEvents_SpecialMotionEventNotifyEventHandler
docset: swmotionstudy
deprecated: false
since_version: 2011 SP0
categories: [documents]
---

# DMotionStudyEvents_SpecialMotionEventNotifyEventHandler

Fired for motion-related special events, such as contacts.

## Signature

```csharp
public delegate System.Int32 DMotionStudyEvents_SpecialMotionEventNotifyEventHandler(System.Double Time, System.Int32 EventType)
```

## Parameters

- `Time` (System.Double): Time
- `EventType` (System.Int32): Motion-related special event as defined in swSpecialMotionEventType_e

## Remarks

If developing a C++ application, then use swMotionStudySpecialEventNotify to register for this notification.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0
