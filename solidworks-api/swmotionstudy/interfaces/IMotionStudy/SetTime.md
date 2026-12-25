---
type: method
interface: IMotionStudy
member: SetTime
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudy.SetTime

Sets the time, in seconds, where to place the timebar on the timeline for this motion study.

## Signature

```csharp
System.Boolean SetTime(System.Double Time)
```

## Parameters

- `Time` (System.Double): Time, in seconds, where to place the timebar on the timeline

## Return Value

True if the timebar is set to the specified time, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IMotionStudy.GetTime`
- `IMotionStudy.GetDuration`
- `IMotionStudy.SetDuration`
