---
type: method
interface: IModeler
member: ProjectCurveOnSurface
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IModeler.ProjectCurveOnSurface

Projects a curve on a surface.

## Signature

```csharp
Curve ProjectCurveOnSurface(Curve CurveIn, Surface SurfaceIn, MathVector ProjDir)
```

## Parameters

- `CurveIn` (Curve): Curve to project
- `SurfaceIn` (Surface): Surface on which to project curve
- `ProjDir` (MathVector): Direction which to project curve

## Return Value

Projected curve

## Remarks

This method does not support non-spline curves. You must convert any non-spline input curves to splines before using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISurface.MakeIsoCurve`
- `ISurface.IMakeIsoCurves`
