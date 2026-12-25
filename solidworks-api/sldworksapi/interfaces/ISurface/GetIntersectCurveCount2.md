---
type: method
interface: ISurface
member: GetIntersectCurveCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# ISurface.GetIntersectCurveCount2

Gets the number of points for a surface-curve intersection.

## Signature

```csharp
System.Int32 GetIntersectCurveCount2(Curve OtherCurve, ref System.Double CurveBound)
```

## Parameters

- `OtherCurve` (Curve): Curve
- `CurveBound` (System.Double): Array of 6 doubles representing the start and end points of the curve

## Return Value

Number of points

## Remarks

Visual Basic and C++ Dispatch applications should use ISurface::IntersectCurve2 instead of this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISurface.IIntersectCurve2`
