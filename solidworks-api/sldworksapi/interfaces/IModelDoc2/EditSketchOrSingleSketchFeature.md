---
type: method
interface: IModelDoc2
member: EditSketchOrSingleSketchFeature
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, sketches, ui]
---

# IModelDoc2.EditSketchOrSingleSketchFeature

Edits a selected sketch or feature sketch.

## Signature

```csharp
void EditSketchOrSingleSketchFeature()
```

## Remarks

This method is valid when one of the following is pre-selected:
- Sketch
- Body feature that is created from one sketch
- Surface feature that is created from one sketch
- Sketch picture
- Pen sketch
- Any item that supports Context menu RMB > Edit Sketch

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.EditSketch`
