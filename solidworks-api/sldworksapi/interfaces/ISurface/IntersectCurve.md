---
type: method
interface: ISurface
member: IntersectCurve
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# ISurface.IntersectCurve

Obsolete. Superseded by ISurface::IntersectCurve2.

## Signature

```csharp
System.Boolean IntersectCurve(System.Object OtherCurve, System.Object CurveBound, ref System.Object PointArray, ref System.Object TArray, ref System.Object UvArray)
```

The help page gives `PointArray`, `TArray` and `UvArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `OtherCurve` (System.Object)
- `CurveBound` (System.Object)
- `PointArray` (System.Object)
- `TArray` (System.Object)
- `UvArray` (System.Object)
