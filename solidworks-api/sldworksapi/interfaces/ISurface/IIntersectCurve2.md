---
type: method
interface: ISurface
member: IIntersectCurve2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# ISurface.IIntersectCurve2

Gets a surface-curve intersection.

## Signature

```csharp
System.Boolean IIntersectCurve2(Curve OtherCurve, ref System.Double CurveBound, System.Int32 PointCount, ref System.Double PointArray, ref System.Double TArray, ref System.Double UvArray)
```

The help page gives `PointArray`, `TArray` and `UvArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `OtherCurve` (Curve): Curve
- `CurveBound` (System.Double): Array of 6 doubles representing the start and end points of the curve
- `PointCount` (System.Int32): Number of points
- `PointArray` (System.Double): Array of points of size PointCount*3
- `TArray` (System.Double): Array of parameters on curve of size PointCount
- `UvArray` (System.Double): Array of parameters on surface of size PointCount*2

## Return Value

True if getting the intersection succeeded, false if not

## Remarks

The curves must be bounded.

Before calling this method, call ISurface::GetIntersectCurveCount2 to get the number of points for this surface-curve intersection.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISurface.IntersectCurve2`
