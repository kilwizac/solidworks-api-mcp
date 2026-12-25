---
type: method
interface: IModelDoc2
member: SketchModifyFlip
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchModifyFlip

Flips the the active or selected sketch about the specified coordinate system axis.

## Signature

```csharp
void SketchModifyFlip(System.Int32 AxisFlag)
```

## Parameters

- `AxisFlag` (System.Int32):

  Axis about which to flip the sketch:
  - X = 1
  - Y = 2

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Flip Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Flip_Sketch_Example_VB.htm)
- [Flip Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Flip_Sketch_Example_VBNET.htm)
- [Flip Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Flip_Sketch_Example_CSharp.htm)
