---
type: method
interface: IMotionStudyManager
member: ActivateMotionStudy
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudyManager.ActivateMotionStudy

Activates the specified study.

## Signature

```csharp
System.Boolean ActivateMotionStudy(System.String MotionStudyName)
```

## Parameters

- `MotionStudyName` (System.String): Name of study to activate

## Return Value

True if the specified study is activated, false if not

## Remarks

To get the names of the available studies, you can call IMotionStudyManager::GetMotionStudyNames or IMotionStudyManager::IGetMotionStudyNames. The names of motion studies also appear on the MotionManager tabs.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Motion Studies (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Motion_Studies_Example_VB.htm)

## See Also

- `IMotionStudyManager.CreateMotionStudy`
- `IMotionStudyManager.DeleteMotionStudy`
- `IMotionStudyManager.GetMotionStudy`
- `IMotionStudyManager.GetMotionStudyCount`
