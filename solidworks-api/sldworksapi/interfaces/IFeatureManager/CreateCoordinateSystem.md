---
type: method
interface: IFeatureManager
member: CreateCoordinateSystem
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# IFeatureManager.CreateCoordinateSystem

Creates a coordinate system feature using the specified entities.

## Signature

```csharp
Feature CreateCoordinateSystem(System.Object OriginPointEntity, System.Object XAxisEntities, System.Object YAxisEntities, System.Object ZAxisEntities)
```

## Parameters

- `OriginPointEntity` (System.Object): Entity (vertex, point, midpoint, or the default point of origin on a part or assembly) for the coordinate system origin
- `XAxisEntities` (System.Object): Array of entities (vertex, point, or midpoint; linear edge or sketch line; non-linear edge or sketch entity; or planar face) for the x axis
- `YAxisEntities` (System.Object): Array of entities (vertex, point, or midpoint; linear edge or sketch line; non-linear edge or sketch entity; or planar face) for the y axis
- `ZAxisEntities` (System.Object): Array of entities (vertex, point, or midpoint; linear edge or sketch line; non-linear edge or sketch entity; or planar face) for the z axis

## Return Value

Feature

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Coordinate System Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Coordinate_System_Feature_Example_VB.htm)

## See Also

- `ICoordinateSystemFeatureData`
- `IFeatureManager.InsertCoordinateSystem`
- `IFeatureManager.CreateCoordinateSystemUsingNumericalValues`
