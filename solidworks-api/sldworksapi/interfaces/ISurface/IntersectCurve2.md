---
type: method
interface: ISurface
member: IntersectCurve2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# ISurface.IntersectCurve2

Gets a surface-curve intersection.

## Signature

```csharp
System.Boolean IntersectCurve2(System.Object OtherCurve, System.Object CurveBound, ref System.Object PointArray, ref System.Object TArray, ref System.Object UvArray)
```

The help page gives `PointArray`, `TArray` and `UvArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `OtherCurve` (System.Object): Curve
- `CurveBound` (System.Object): Array of 6 doubles representing the start and end points of the curve
- `PointArray` (System.Object): Array of points
- `TArray` (System.Object): Array of parameters on curve
- `UvArray` (System.Object): Array of parameters on surface

## Return Value

True if getting the intersection succeeded, false if not

## Remarks

The curves must be bounded.

Visual Basic and C++ Dispatch applications should use this method instead of using ISurface::GetIntersectCurveCount2.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISurface.IIntersectCurve2`
