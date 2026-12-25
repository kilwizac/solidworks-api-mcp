---
type: method
interface: ISurface
member: IGetMakeIsoCurvesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [documents]
---

# ISurface.IGetMakeIsoCurvesCount

Gets the number of curves that represent the ISO line of a given direction.

## Signature

```csharp
System.Int32 IGetMakeIsoCurvesCount(ref System.Double UvRange, ref System.Double Dir, System.Double Angle, System.Double Tol)
```

## Parameters

- `UvRange` (System.Double): Array of 4 doubles indicating the range of surface to use (see Remarks)
- `Dir` (System.Double):

  Array of 3 doubles indicating the direction of the projection on the surface (see
  Remarks)
- `Angle` (System.Double): Angle relative to Dir where to create the curves
- `Tol` (System.Double): Tolerance of the curves to create

## Return Value

Number of curves to create

## Remarks

The uvRange argument is an array of 4 doubles indicating the minimum and maximum U and V values:

[ u_min, u_max, v_min, v_max ]

The dir argument is an array of 3 doubles representing the unit vector:

[ x, y, z ]

Call this method before calling ISurface::IMakeIsoCurves.

## Availability

SOLIDWORKS 2004 SP2, Revision Number 12.2

## See Also

- `ISurface.IMakeIsoCurve`
- `ISurface.MakeIsoCurve`
- `ISurface.MakeIsoCurves`
