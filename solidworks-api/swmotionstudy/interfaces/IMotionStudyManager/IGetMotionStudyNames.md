---
type: method
interface: IMotionStudyManager
member: IGetMotionStudyNames
returns: System.String
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudyManager.IGetMotionStudyNames

Gets the names of the studies for this model.

## Signature

```csharp
System.String IGetMotionStudyNames(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of studies for this model

## Return Value

Names of the studies for this model

## Remarks

This method gets the names of both SOLIDWORKS Simulation and SOLIDWORKS Motion studies. Use IMotionStudy::StudyType to ensure that a given study is a motion study before using other Motion APIs.

Before calling this method, call IMotionStudyManager::GetMotionStudyCount to get the size of Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IMotionStudyManager.GetMotionStudyNames`
- `IMotionStudyManager.GetMotionStudy`
- `IMotionStudyManager.DeleteMotionStudy`
- `IMotionStudyManager.CreateMotionStudy`
- `IMotionStudyManager.ActivateMotionStudy`
