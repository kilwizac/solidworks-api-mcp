---
type: property
interface: IAVIParameter
member: RendererType
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IAVIParameter.RendererType

Gets or sets the renderer type to save the animation.

## Signature

```csharp
System.Int32 RendererType {get; set;}
```

## Return Value

Renderer type as defined by swRendererType_e

## Remarks

If the renderer type is set to Custom, then you can change the height and width of the animation, preserve the aspect ratio of the animation, and set the aspect ratio to either the screen ratio or a value.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)
