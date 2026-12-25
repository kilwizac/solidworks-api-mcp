---
type: method
interface: IModelDoc2
member: SketchModifyRotate
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchModifyRotate

Rotates the coordinate system of the active or selected sketch.

## Signature

```csharp
void SketchModifyRotate(System.Double CenterX, System.Double CenterY, System.Double Angle)
```

## Parameters

- `CenterX` (System.Double): X point to rotate about
- `CenterY` (System.Double): Y point to rotate about
- `Angle` (System.Double): Angle of rotation

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Rotate, Scale, and Copy Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_CSharp.htm)
- [Rotate, Scale, and Copy Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VBNET.htm)
- [Rotate, Scale, and Copy Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VB.htm)
