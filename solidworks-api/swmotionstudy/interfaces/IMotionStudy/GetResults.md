---
type: method
interface: IMotionStudy
member: GetResults
returns: MotionStudyResults
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudy.GetResults

Gets the results object for the specified type of motion study.

## Signature

```csharp
MotionStudyResults GetResults(System.Int32 StudyType)
```

## Parameters

- `StudyType` (System.Int32): Type of motion study as defined by swMotionStudyType_e

## Return Value

Results object for the specified type of motion study

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Plots and Get Values (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_CSharp.htm)
- [Create Plots and Get Values (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_VBNET.htm)
- [Create Plots and Get Values (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_VB.htm)
