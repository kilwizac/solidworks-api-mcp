---
type: method
interface: IMotionStudyManager
member: GetMotionStudyNames
returns: System.Object
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudyManager.GetMotionStudyNames

Gets the names of the studies for this model.

## Signature

```csharp
System.Object GetMotionStudyNames()
```

## Return Value

Names of the studies for this model

## Remarks

This method gets the names of both SOLIDWORKS Simulation and SOLIDWORKS Motion studies. Use IMotionStudy::StudyType to ensure that a given study is a motion study before using other Motion APIs.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Motion Studies (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Motion_Studies_Example_VB.htm)

## See Also

- `IMotionStudyManager.IGetMotionStudyNames`
- `IMotionStudyManager.GetMotionStudyCount`
- `IMotionStudyManager.GetMotionStudy`
- `IMotionStudyManager.DeleteMotionStudy`
- `IMotionStudyManager.CreateMotionStudy`
- `IMotionStudyManager.ActivateMotionStudy`
