---
type: method
interface: ISurface
member: ReverseEvaluate
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# ISurface.ReverseEvaluate

Gets the UV parameters at the specified location, which must be on the surface.

## Signature

```csharp
System.Object ReverseEvaluate(System.Double PositionX, System.Double PositionY, System.Double PositionZ)
```

## Parameters

- `PositionX` (System.Double): X position on the surface
- `PositionY` (System.Double): Y position on the surface
- `PositionZ` (System.Double): Z position on the surface

## Return Value

Array of doubles describing the UV parameters

## Remarks

At parametric singularities, such as sphere poles, the non-degenerate parameter is returned as the lowest value in its range. To determine the UV range, call ISurface::Parameterization or ISurface::IParameterization.

IFace2::ReverseEvaluate and IFace2::IReverseEvaluate return corrected UV parameters for periodic surfaces; thus, you should use either of these methods when dealing with periodic surfaces.

## See Also

- `ISurface.IReverseEvaluate`
- `ISurface.Evaluate`
- `ISurface.EvaluateAtPoint`
- `ISurface.IEvaluate`
- `ISurface.IEvaluateAtPoint`
