---
type: method
interface: IMotionStudyManager
member: GetMotionStudy
returns: MotionStudy
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudyManager.GetMotionStudy

Gets the specified motion study.

## Signature

```csharp
MotionStudy GetMotionStudy(System.String MotionStudyName)
```

## Parameters

- `MotionStudyName` (System.String): Name of motion study to get

## Return Value

Motion study

## Remarks

This method gets the names of both SOLIDWORKS Simulation and SOLIDWORKS Motion studies. Use IMotionStudy::StudyType to ensure that a given study is a motion study before using other Motion APIs.

To get the names of the available motion studies, you can call IMotionStudyManager::GetMotionStudyNames or IMotionStudyManager::IGetMotionStudyNames. The names of motion studies also appear on the MotionManager tabs.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Motion Studies (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Motion_Studies_Example_VB.htm)
- [Get Motion Study Properties and Results (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Get_COSMOSMotion_Motion_Study_Properties_and_Results_Example_VB.htm)
- [Add Spring to Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Add_Spring_to_Motion_Study_Example_CSharp.htm)
- [Add Spring to Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Add_Spring_to_Motion_Study_Example_VBNET.htm)
- [Add Spring to Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Add_Spring_to_Motion_Study_Example_VB.htm)
- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IMotionStudyManager.ActivateMotionStudy`
- `IMotionStudyManager.CreateMotionStudy`
- `IMotionStudyManager.DeleteMotionStudy`
- `IMotionStudyManager.GetMotionStudyCount`
