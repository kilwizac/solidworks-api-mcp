---
type: method
interface: ISurface
member: IntersectSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ISurface.IntersectSurface

Gets a surface-surface intersection.

## Signature

```csharp
System.Boolean IntersectSurface(System.Object OtherSurf, ref System.Object CurveArray, ref System.Object BoundsArray)
```

The help page gives `BoundsArray` and `CurveArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `OtherSurf` (System.Object): Intersecting surface
- `CurveArray` (System.Object): Array of curves
- `BoundsArray` (System.Object): Array containing the curve bounds

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Intersecting Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersecting_Faces_Example_VB.htm)

## See Also

- `ISurface.IIntersectSurface`
- `ISurface.GetIntersectSurfaceCount`
