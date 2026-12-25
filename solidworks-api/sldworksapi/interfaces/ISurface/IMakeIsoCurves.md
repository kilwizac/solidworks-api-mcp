---
type: method
interface: ISurface
member: IMakeIsoCurves
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [documents]
---

# ISurface.IMakeIsoCurves

Creates curves on a surface.

## Signature

```csharp
System.Boolean IMakeIsoCurves(ref System.Double UvRange, ref System.Double Dir, System.Double Angle, System.Double Tol, System.Int32 CurveCount, out Curve Curves, out System.Double CurveBounds)
```

## Parameters

- `UvRange` (System.Double): Array of 4 doubles indicating the range of the surface to use (see Remarks)
- `Dir` (System.Double): Array of 3 doubles indicating the direction of projection on the surface (see Remarks)
- `Angle` (System.Double): Angle relative to dir where to create the curves
- `Tol` (System.Double): Tolerance of the curves
- `CurveCount` (System.Int32): Number of curves to create (see Remarks)
- `Curves` (Curve): Array of curves of size CurveCount
- `CurveBounds` (System.Double): Array of doubles of size 2*Curves indicating the parametric bounds of the curve

## Return Value

True if curves are created on the surface, false if not

## Remarks

The UvRange argument is an array of 4 doubles indicating the minimum and maximum U and V values:

[ u_min, u_max, v_min, v_max ]

The dir argument is an array of 3 doubles representing the unit vector:

[ x, y, z ]

Before calling this method, call ISurface::IGetMakeIsoCurvesCount.

## Availability

SOLIDWORKS 2004 SP2, Revision Number 12.2

## See Also

- `ISurface.MakeIsoCurves`
- `ISurface.MakeIsoCurve`
- `ISurface.IMakeIsoCurve`
