---
type: method
interface: IMotionStudyManager
member: GetMotionStudyCount
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudyManager.GetMotionStudyCount

Gets the number of motion studies for this model.

## Signature

```csharp
System.Int32 GetMotionStudyCount()
```

## Return Value

Number of motion studies

## Remarks

This method gets the count of both SOLIDWORKS Simulation and SOLIDWORKS Motion studies. Use IMotionStudy::StudyType to ensure that a given study is a motion study before using other Motion APIs.

Call this method before calling IMotionStudyManager::IGetMotionStudyNames to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Motion Studies (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Motion_Studies_Example_VB.htm)
- [Fire Events for External Output Time Step Changes (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_CSharp.htm)
- [Fire Events for External Output Time Step Changes (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VBNET.htm)
- [Fire Events for External Output Time Step Changes (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VB.htm)

## See Also

- `IMotionStudyManager.ActivateMotionStudy`
- `IMotionStudyManager.CreateMotionStudy`
- `IMotionStudyManager.DeleteMotionStudy`
- `IMotionStudyManager.GetMotionStudy`
- `IMotionStudyManager.GetMotionStudyNames`
