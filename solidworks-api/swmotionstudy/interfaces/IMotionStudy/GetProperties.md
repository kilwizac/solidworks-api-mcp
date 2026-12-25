---
type: method
interface: IMotionStudy
member: GetProperties
returns: MotionStudyProperties
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudy.GetProperties

Gets the properties object for the specified type of motion study.

## Signature

```csharp
MotionStudyProperties GetProperties(System.Int32 StudyType)
```

## Parameters

- `StudyType` (System.Int32): Type of motion study as defined by swMotionStudyType_e

## Return Value

Properties object for the specified motion study

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Motion Study Properties and Results (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Get_COSMOSMotion_Motion_Study_Properties_and_Results_Example_VB.htm)
- [Fire Events for External Output Time Step Changes (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_CSharp.htm)
- [Fire Events for External Output Time Step Changes (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VBNET.htm)
- [Fire Events for External Output Time Step Changes (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VB.htm)
