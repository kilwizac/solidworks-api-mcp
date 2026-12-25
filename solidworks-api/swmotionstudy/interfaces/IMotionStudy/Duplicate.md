---
type: method
interface: IMotionStudy
member: Duplicate
returns: MotionStudy
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudy.Duplicate

Creates a new motion study based on the specified motion study.

## Signature

```csharp
MotionStudy Duplicate()
```

## Return Value

Duplicated motion study

## Remarks

The name of the duplicated motion study is Motion Study followed by a number. The number for the duplicated motion study is determined by incrementing the number of the Motion Study with the highest number by 1 and adding that number to the duplicated motion study's name (e.g., only Motion Study 1 exists; duplicated motion study's name is Motion Study 2).

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)
