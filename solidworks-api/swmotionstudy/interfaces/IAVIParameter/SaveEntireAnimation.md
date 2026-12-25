---
type: property
interface: IAVIParameter
member: SaveEntireAnimation
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents, file-io]
readonly: false
---

# IAVIParameter.SaveEntireAnimation

Gets or sets whether to save the entire animation.

## Signature

```csharp
System.Boolean SaveEntireAnimation {get; set;}
```

## Return Value

True to save the entire animation, false to not

## Remarks

If this property is set to false, then specify the start time and end time of the time period of the animation to which to save to the animation file or files.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Motion Studies (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Motion_Studies_Example_VB.htm)
- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IAVIParameter.ScreenHeight`
- `IAVIParameter.ScreenWidth`
