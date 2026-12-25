---
type: method
interface: ISurface
member: IIntersectCurve
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# ISurface.IIntersectCurve

Obsolete. Superseded by ISurface::IIntersectCurve2.

## Signature

```csharp
System.Boolean IIntersectCurve(Curve OtherCurve, ref System.Double CurveBound, System.Int32 PointCount, ref System.Double PointArray, ref System.Double TArray, ref System.Double UvArray)
```

The help page gives `PointArray`, `TArray` and `UvArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `OtherCurve` (Curve)
- `CurveBound` (System.Double)
- `PointCount` (System.Int32)
- `PointArray` (System.Double)
- `TArray` (System.Double)
- `UvArray` (System.Double)
