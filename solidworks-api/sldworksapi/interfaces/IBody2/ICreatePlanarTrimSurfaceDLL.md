---
type: method
interface: IBody2
member: ICreatePlanarTrimSurfaceDLL
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP1
categories: [documents, geometry]
---

# IBody2.ICreatePlanarTrimSurfaceDLL

Creates a planar trim surface for this body.

## Signature

```csharp
void ICreatePlanarTrimSurfaceDLL(System.Int32 VertexCount, ref System.Double Points, ref System.Double Normal)
```

## Parameters

- `VertexCount` (System.Int32): Number of vertices
- `Points` (System.Double): Pointer to an array of doubles describing the points for the surface; trim curves are automatically created between each sequential vertex
- `Normal` (System.Double): Pointer to an array of normal vectors for the surface

## Remarks

You can use this method instead of IBody2:CreateTrimmedSurface, IBody2::ICreatePlanarSurface, and ISurface::IAddTrimmingLoop2.

## Availability

SOLIDWORKS 2004 SP1, Revision Number 12

## See Also

- `IBody2.CreatePlanarTrimSurfaceDLL`
