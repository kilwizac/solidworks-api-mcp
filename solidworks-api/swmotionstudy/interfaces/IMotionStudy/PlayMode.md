---
type: property
interface: IMotionStudy
member: PlayMode
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IMotionStudy.PlayMode

Gets the mode in which this motion study is playing or sets the mode in which to play this motion study.

## Signature

```csharp
System.Int32 PlayMode {get; set;}
```

## Return Value

Mode in which this motion study is playing or mode in which to play this motion study as defined in swAnimationPlayMode_e

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IMotionStudy.IsPlaying`
- `IMotionStudy.PlayFromStart`
- `IMotionStudy.Play`
- `IMotionStudy.Stop`
