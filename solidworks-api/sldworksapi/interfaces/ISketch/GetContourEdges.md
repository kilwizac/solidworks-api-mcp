---
type: method
interface: ISketch
member: GetContourEdges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [geometry, sketches]
---

# ISketch.GetContourEdges

Gets the edges for a sketch that has one contour.

## Signature

```csharp
System.Object GetContourEdges(System.Object Xform)
```

## Parameters

- `Xform` (System.Object): Array of size 16 doubles representing the transform

## Return Value

Array of edges

## Remarks

This method supports sketches with one contour only. For sketches with multiple contours, use ISketch::GetSketchContours or ISketch::IGetSketchContours and then ISketchContour::GetEdges or ISketchContour::IGetEdges.

Specifying the unit transform returns the edges in the space of the sketch.

If your application is expecting the returned edges to be in the context of the model's coordinate system, then xform should be the inverse of the transform returned by ISketch::ModelToSketchTransform.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISketch.GetContourEdgeCount`
- `ISketch.IGetContourEdges`
- `ISketchContour`
