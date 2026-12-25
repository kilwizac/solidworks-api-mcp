---
type: method
interface: IModeler
member: CreateCylindricalSurface2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IModeler.CreateCylindricalSurface2

Creates an untrimmed cylindrical surface.

## Signature

```csharp
System.Object CreateCylindricalSurface2(System.Object Center, System.Object Direction, System.Object RefDirection, System.Double Radius)
```

## Parameters

- `Center` (System.Object): Array containing 3 doubles for XYZ location of the center of the bottom
- `Direction` (System.Object): Array containing 3 doubles for XYZ direction of the axis of the cylindrical surface
- `RefDirection` (System.Object): Array containing 3 doubles for XYZ direction of the axis of the cylindrical surface
- `Radius` (System.Double): Radius at the center

## Return Value

Surface

## Remarks

You can trim the resulting surface to generate a sheet body, for example, using ISurface::CreateTrimmedSheet.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Create Spherical Surface, Trimmed Sheet, and Feature from Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Spherical_Surface_Trimmed_Sheet_and_Feature_From_Body_Example_VB.htm)

## See Also

- `IModeler.CreateBsplineSurface`
- `IModeler.CreateConicalSurface2`
- `IModeler.CreateCoonsBSurface`
- `IModeler.CreateExtrusionSurface`
- `IModeler.CreateLoftSurface`
- `IModeler.CreateOffsetSurface`
- `IModeler.CreatePlanarSurface2`
- `IModeler.CreateRuledSurface`
- `IModeler.CreateSheetFromSurface`
- `IModeler.CreateSphericalSurface2`
- `IModeler.CreateSweptSurface`
- `IModeler.CreateToroidalSurface`
- `IModeler.ICreateBsplineSurface`
- `IModeler.ICreateConicalSurface2`
- `IModeler.ICreateCylindricalSurface2`
- `IModeler.ICreateExtrusionSurface`
- `IModeler.ICreateLoftSurface`
- `IModeler.ICreateOffsetSurface`
- `IModeler.ICreatePlanarSurface2`
- `IModeler.ICreateRuledSurface`
- `IModeler.ICreateSphericalSurface2`
- `IModeler.ICreateSweptSurface`
- `IModeler.ICreateToroidalSurface`
