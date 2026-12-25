---
type: method
interface: ISketch
member: IGetContourEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [geometry, sketches]
---

# ISketch.IGetContourEdges

Gets the edges for a sketch that has one contour.

## Signature

```csharp
Edge IGetContourEdges(ref System.Double Xform, System.Int32 EdgeCount)
```

## Parameters

- `Xform` (System.Double): Sketch entities, edges
- `EdgeCount` (System.Int32): Number of edges

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

This method supports sketches with one contour only. For sketches with multiple contours, use ISketch::GetSketchContours or ISketch::IGetSketchContours and then ISketchContour::GetEdges or ISketchContour::IGetEdges.

To get the number of edges, call ISketch::GetContourEdgesCount before calling this method.

Specifying the unit transform returns the edges in the space of the sketch.

If your application is expecting the returned edges to be in the context of the model's coordinate system, then xform should be the inverse of the transform returned by ISketch::ModelToSketchTransform.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISketch.GetContourEdges`
- `ISketchContour`
