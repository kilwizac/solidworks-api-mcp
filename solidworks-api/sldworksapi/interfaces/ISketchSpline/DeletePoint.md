---
type: method
interface: ISketchSpline
member: DeletePoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchSpline.DeletePoint

Deletes a point on this spline.

## Signature

```csharp
System.Boolean DeletePoint(SketchPoint Point)
```

## Parameters

- `Point` (SketchPoint): Sketch point to delete (see Remarks)

## Return Value

True if the point is deleted, false if not

## Remarks

This method does not work if Point specifies the start or end point of this spline.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchSpline.GetPointCount`
- `ISketchSpline.GetPoints2`
- `ISketchSpline.InsertPoint`
- `ISketchSpline.IGetPoints`
- `ISketchSpline.IEnumPoints`
- `ISplineHandle.SplinePointNumber`
- `ISketchSpline.ShowInflectionPoints`
