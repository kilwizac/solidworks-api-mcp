---
type: event
interface: DMotionStudyEvents_StartCalculateNotifyEventHandler
docset: swmotionstudy
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# DMotionStudyEvents_StartCalculateNotifyEventHandler

Fired when a motion study is calculated.

## Signature

```csharp
public delegate System.Int32 DMotionStudyEvents_StartCalculateNotifyEventHandler(System.Double Time)
```

## Parameters

- `Time` (System.Double): Time when event fired (i.e., time at which calculations start)

## Remarks

If developing a C++ application, then use swMotionStudyStartCalculateNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Fire Events for External Output Time Step Changes (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_CSharp.htm)
- [Fire Events for External Output Time Step Changes (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VBNET.htm)
- [Fire Events for External Output Time Step Changes (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VB.htm)
