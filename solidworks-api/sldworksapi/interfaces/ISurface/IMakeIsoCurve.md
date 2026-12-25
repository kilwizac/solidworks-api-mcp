---
type: method
interface: ISurface
member: IMakeIsoCurve
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [documents]
---

# ISurface.IMakeIsoCurve

Creates a curve that represents the ISO line of a given surface.

## Signature

```csharp
Curve IMakeIsoCurve(System.Boolean UorV, System.Double UvValue)
```

## Parameters

- `UorV` (System.Boolean): True to specify V, false to specify U
- `UvValue` (System.Double): U or V vertex or point that specifies the intersection of two curves

## Return Value

Curve

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## See Also

- `ISurface.MakeIsoCurve`
- `ISurface.MakeIsoCurves`
- `ISurface.IMakeIsoCurves`
- `ISurface.IGetMakeIsoCurvesCount`
