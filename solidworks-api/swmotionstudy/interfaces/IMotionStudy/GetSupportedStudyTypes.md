---
type: method
interface: IMotionStudy
member: GetSupportedStudyTypes
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudy.GetSupportedStudyTypes

Gets the types of studies supported by this motion study.

## Signature

```csharp
System.Boolean GetSupportedStudyTypes(out System.Int32 SupportedTypes)
```

## Parameters

- `SupportedTypes` (System.Int32): Type of motion study as defined by swMotionStudyType_e

## Return Value

True if this method runs successfully, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IMotionStudy.StudyType`
