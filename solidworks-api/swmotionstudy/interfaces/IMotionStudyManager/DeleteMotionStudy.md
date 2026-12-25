---
type: method
interface: IMotionStudyManager
member: DeleteMotionStudy
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudyManager.DeleteMotionStudy

Deletes the specified motion study.

## Signature

```csharp
System.Boolean DeleteMotionStudy(System.String MotionStudyName)
```

## Parameters

- `MotionStudyName` (System.String): Name of motion study to delete

## Return Value

True if the motion study is deleted, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Motion Studies (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Motion_Studies_Example_VB.htm)

## See Also

- `IMotionStudyManager.CreateMotionStudy`
- `IMotionStudyManager.GetMotionStudy`
- `IMotionStudyManager.GetMotionStudyCount`
- `IMotionStudyManager.GetMotionStudyNames`
- `IMotionStudyManager.IGetMotionStudyNames`
- `IMotionStudyManager.ActivateMotionStudy`
