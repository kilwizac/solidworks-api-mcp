---
type: property
interface: ISketchSpline
member: CurveDegree
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [sketches]
readonly: false
---

# ISketchSpline.CurveDegree

Gets or sets the degree of curve for this Bezier curve style spline.

## Signature

```csharp
System.Int32 CurveDegree {get; set;}
```

## Return Value

Degree of curve or -1 if not a Bezier curve style spline

## Remarks

This property is only valid for a style spline whose curve type is swStyleSplineCurveType_e.BezierCurve.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `ISketchSpline.IsStyleSpline`
