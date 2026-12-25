---
type: method
interface: ISurface
member: GetIntersectSurfaceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ISurface.GetIntersectSurfaceCount

Gets the number of curves for a surface-surface intersection.

## Signature

```csharp
System.Int32 GetIntersectSurfaceCount(Surface OtherSurface)
```

## Parameters

- `OtherSurface` (Surface): Other surface

## Return Value

Number of curves

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISurface.IntersectSurface`
- `ISurface.IIntersectSurface`
