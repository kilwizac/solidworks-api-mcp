---
type: method
interface: IModelDoc2
member: SketchModifyTranslate
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchModifyTranslate

Translates the coordinate system of the active or selected sketch.

## Signature

```csharp
void SketchModifyTranslate(System.Double StartX, System.Double StartY, System.Double EndX, System.Double EndY)
```

## Parameters

- `StartX` (System.Double): X sketch value defining the from-position
- `StartY` (System.Double): Y sketch value defining the from-position
- `EndX` (System.Double): X sketch value defining the to-position
- `EndY` (System.Double): Y sketch value defining the to-position

## Return Value

The sketch is translated from the XY start point position to the XY end point position.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Translate Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Sketch_Example_VB.htm)
- [Translate Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Sketch_Example_VBNET.htm)
- [Translate Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Sketch_Example_CSharp.htm)

## See Also

- `IModelDoc2.ToolsSketchTranslate`
