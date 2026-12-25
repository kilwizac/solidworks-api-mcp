---
type: method
interface: IModeler
member: ICreateSheetFromSurface2
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IModeler.ICreateSheetFromSurface2

Creates a sheet (surface) body from a surface.

## Signature

```csharp
Body2 ICreateSheetFromSurface2(Surface SurfaceIn, ref System.Double UvRange)
```

## Parameters

- `SurfaceIn` (Surface): Surface from which you want to create this sheet body
- `UvRange` (System.Double): Array of UV values for this surface

## Return Value

Newly created body

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IModeler.CreateSheetFromSurface`
- `IModeler.ICreateSheetFromFaces`
- `ISurface.CreateTrimmedSheet`
- `IModeler.CreateSheetFromFaces`
