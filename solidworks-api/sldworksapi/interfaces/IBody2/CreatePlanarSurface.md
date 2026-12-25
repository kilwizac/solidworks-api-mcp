---
type: method
interface: IBody2
member: CreatePlanarSurface
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.CreatePlanarSurface

Creates a new infinite planar surface.

## Signature

```csharp
System.Object CreatePlanarSurface(System.Object VRootPoint, System.Object VNormal)
```

## Parameters

- `VRootPoint` (System.Object): Array of 3 doubles (x,y,z)
- `VNormal` (System.Object): Array of 3 doubles (x,y,z)

## Return Value

New planar surface

## Remarks

You can use this method with:
- A set of related functions that construct a body from trimmed surfaces.
- Trimming curve creation routines (for example, ISurface::AddTrimmingLoop2) to construct a trimmed surface.

To create a planar trimmed surface directly from the vertex points, see IBody2::CreatePlanarTrimSurfaceDLL.

Any existing object created by this method is destroyed if you call this method again.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Body Using Trimmed Surfaces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Body_using_Trimmed_Surfaces_Example_VB.htm)

## See Also

- `IBody2.ICreatePlanarSurface`
