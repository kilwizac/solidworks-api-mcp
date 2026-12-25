---
type: method
interface: IMotionStudy
member: SaveToAVI
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents, file-io]
---

# IMotionStudy.SaveToAVI

Saves the animation to a .avi, .bmp, or .tga file.

## Signature

```csharp
System.Boolean SaveToAVI(System.String FileName, AVIParameter Parameter)
```

## Parameters

- `FileName` (System.String): Path and filename where to save a .avi, .bmp, or .tga file
- `Parameter` (AVIParameter): Parameters for the .avi file

## Return Value

True if the animation is saved to the specified file, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IAVIParameter.MotionBlur`
