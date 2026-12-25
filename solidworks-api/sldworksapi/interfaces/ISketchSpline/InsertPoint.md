---
type: method
interface: ISketchSpline
member: InsertPoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchSpline.InsertPoint

Inserts a point at the specified coordinates of this spline.

## Signature

```csharp
System.Boolean InsertPoint(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X coordinate on this spline
- `Y` (System.Double): Y coordinate on this spline
- `Z` (System.Double): Z coordinate on this spline

## Return Value

True if a point is added to the spline, false if not

## Remarks

This method works only if X, Y, and Z specify a location on this spline. You cannot add a new point that is not on this spline.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchSpline.DeletePoint`
- `ISketchSpline.GetPointCount`
- `ISketchSpline.GetPoints2`
- `ISketchSpline.IEnumPoints`
- `ISplineHandle.SplinePointNumber`
- `ISketchSpline.ShowInflectionPoints`
