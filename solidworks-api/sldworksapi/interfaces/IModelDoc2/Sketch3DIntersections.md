---
type: method
interface: IModelDoc2
member: Sketch3DIntersections
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.Sketch3DIntersections

Creates new sketch segments based on the selected surfaces.

## Signature

```csharp
void Sketch3DIntersections()
```

## Remarks

The new sketch segments are added either to the active sketch or to an appropriate new sketch.

If the active sketch is a 2D sketch and the intersection curves are not in that plane, then the resulting sketch segments are projected onto the plane of the sketch.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISurface.GetIntersectCurveCount2`
- `ISurface.IIntersectCurve2`
- `ISurface.IntersectCurve2`
