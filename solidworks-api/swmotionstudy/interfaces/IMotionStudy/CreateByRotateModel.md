---
type: method
interface: IMotionStudy
member: CreateByRotateModel
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudy.CreateByRotateModel

Creates an animation that rotates the model.

## Signature

```csharp
System.Boolean CreateByRotateModel(System.Boolean DeleteExistingPath, System.Int32 Axis, System.Int32 RotationCount, System.Int32 Direction, System.Double Duration, System.Double StartTime)
```

## Parameters

- `DeleteExistingPath` (System.Boolean): True to delete any existing animation sequences, false to not
- `Axis` (System.Int32): Axis about which to rotate the model as defined by swAnimatorAxisOfRotation_e
- `RotationCount` (System.Int32): Number of rotations
- `Direction` (System.Int32): Direction of rotation as defined by swAnimatorDirectionOfRotation_e
- `Duration` (System.Double): Length of time of the animation in seconds
- `StartTime` (System.Double): Time to start this animation (see Remarks)

## Return Value

True if the animation is created, false if not

## Remarks

If you have existing animation sequences, then the start time of this animation should account for the total time of all previous sequences. If this is a new animation sequence, set StartTime to 0 to start the animation immediately, or type a value to delay the start of the sequence.

Example:

```
' Precondition: Active document contains a part or an assembly.

Option Explicit

Dim swApp As SldWorks.SldWorks
Dim swModel As SldWorks.ModelDoc2
Dim swModelDocExt As SldWorks.ModelDocExtension
Dim swMotionMgr As SwMotionStudy.MotionStudyManager
Dim swMotion As SwMotionStudy.MotionStudy
Dim boolstatus As Boolean

Sub main()

Set swApp = Application.SldWorks
'
Set swModel = swApp.ActiveDoc
Set swModelDocExt = swModel.Extension
Set swMotionMgr = swModelDocExt.GetMotionStudyManager
' Create a new motion study
Set swMotion = swMotionMgr.CreateMotionStudy
' Delete any existing animation sequences,
' set the animation duration to 5 seconds, and play
' the animation immediately when IMotionStudy::Play is called
boolstatus = swMotion.CreateByRotateModel(True, swRotationAboutXAxis, 1, swRotationClockwise, 10, 0)
' Play the animation
swMotion.Play

End Sub
```

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IMotionStudy.CreateByCollapse`
- `IMotionStudy.CreateByExplode`
