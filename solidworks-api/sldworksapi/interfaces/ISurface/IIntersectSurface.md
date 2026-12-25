---
type: method
interface: ISurface
member: IIntersectSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ISurface.IIntersectSurface

Gets a surface-surface intersection.

## Signature

```csharp
System.Boolean IIntersectSurface(Surface OtherSurf, System.Int32 CurveCount, ref Curve CurveArray, ref System.Double BoundsArray)
```

The help page gives `BoundsArray` and `CurveArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `OtherSurf` (Surface): Intersecting surface
- `CurveCount` (System.Int32): Number of curves
- `CurveArray` (Curve): Array of curves of size CurveCount
- `BoundsArray` (System.Double): Array of curve bounds of size CurveCount*2

## Return Value

True if successful, false if not

## Remarks

Before calling this method, call ISurface::GetIntersectSurfaceCount to get the curve count for this surface-surface intersection.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISurface.IntersectSurface`
