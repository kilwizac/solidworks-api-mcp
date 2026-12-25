---
type: method
interface: IBody2
member: CreatePlanarTrimSurfaceDLL
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP1
categories: [documents, geometry]
---

# IBody2.CreatePlanarTrimSurfaceDLL

Creates a planar trim surface for this body.

## Signature

```csharp
System.Boolean CreatePlanarTrimSurfaceDLL(System.Object Points, System.Object Normal)
```

## Parameters

- `Points` (System.Object): Array of the points for the surface; trim curves are automatically created between each sequential vertex
- `Normal` (System.Object): Array of normal vector for the surface

## Return Value

True if planar trim surface is created, false if not

## Remarks

You can use this method instead of IBody2:CreateTrimmedSurface, IBody2::ICreatePlanarSurface, and ISurface::AddTrimmingLoop2.

## Availability

SOLIDWORKS 2004 SP1, Revision Number 12

## Examples

- [Create Imported Solid Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Solid_Body_Example_CSharp.htm)
- [Create Imported Solid Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Solid_Body_Example_VBNET.htm)
- [Create Imported Solid Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Solid_Body_Example_VB.htm)

## See Also

- `IBody2.ICreatePlanarTrimSurfaceDLL`
