---
type: interface
interface: IMotionStudyManager
docset: swmotionstudy
deprecated: false
since_version: unknown
categories: [documents]
---

# IMotionStudyManager

Allows access to the MotionManager.

## Remarks

The getters of this interface return all studies currently defined, SOLIDWORKS Motion studies as well as SOLIDWORKS Simulation studies. Use IMotionStudy::StudyType to ensure that a given study is a motion study before using other Motion APIs.

## Examples

- [Create Motion Studies (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Motion_Studies_Example_VB.htm)
- [Create Plots and Get Values (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_CSharp.htm)
- [Create Plots and Get Values (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_VBNET.htm)
- [Create Plots and Get Values (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_VB.htm)
- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IAVIParameter`
- `IMotionStudy`

## Accessors

- `IModelDocExtension.GetMotionStudyManager`
