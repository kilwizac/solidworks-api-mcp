---
type: method
interface: IModeler
member: CreateRuledSurface
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IModeler.CreateRuledSurface

Creates a ruled surface from the curves.

## Signature

```csharp
System.Object CreateRuledSurface(System.Object Curve1In, System.Object Curve2In, System.Object Apex)
```

## Parameters

- `Curve1In` (System.Object): First curve
- `Curve2In` (System.Object): Second curve
- `Apex` (System.Object): Array of 3 doubles, (x, y, z), the apex point

## Return Value

Newly created ruled surface

## Remarks

Valid input curves are b-curves.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Ruled Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ruled_Surface_Example_VB.htm)

## See Also

- `IModeler.CreateBsplineSurface`
- `IModeler.CreateConicalSurface2`
- `IModeler.CreateCoonsBSurface`
- `IModeler.CreateCylindricalSurface2`
- `IModeler.CreateExtrudedBody`
- `IModeler.CreateExtrusionSurface`
- `IModeler.CreateLoftSurface`
- `IModeler.CreateOffsetSurface`
- `IModeler.CreatePlanarSurface2`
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
- `IModeler.ICreateSheetFromSurface2`
- `IModeler.ICreateSphericalSurface2`
- `IModeler.ICreateSweptSurface`
- `IModeler.ICreateToroidalSurface`
- `IModeler.CreateRuledSurfaceFromEdge`
- `IModeler.ICreateRuledSurfaceFromEdge`
- `IFeatureManager.InsertRuledSurfaceFromEdge2`
