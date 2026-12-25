---
type: method
interface: IModelDoc2
member: SketchModifyScale
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchModifyScale

Scales the active or selected sketch.

## Signature

```csharp
System.Boolean SketchModifyScale(System.Double ScaleFactor)
```

## Parameters

- `ScaleFactor` (System.Double): Amount by which to scale sketch

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Rotate, Scale, and Copy Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_CSharp.htm)
- [Rotate, Scale, and Copy Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VBNET.htm)
- [Rotate, Scale, and Copy Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VB.htm)

## See Also

- `IModelDoc2.ToolsSketchScale`
