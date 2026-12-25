---
type: method
interface: IFeatureManager
member: InsertRuledSurfaceFromEdge2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [features, geometry]
---

# IFeatureManager.InsertRuledSurfaceFromEdge2

Inserts a ruled surface from the selected edge on this feature.

## Signature

```csharp
Feature InsertRuledSurfaceFromEdge2(System.Int32 Type, System.Double Length, System.Boolean FlipPullDir, System.Boolean FlipDir, System.Boolean TrimAndSew, System.Double Angle, System.Boolean CoordInput, System.Double X, System.Double Y, System.Double Z, System.Boolean BConnectSurface)
```

## Parameters

- `Type` (System.Int32):

  - 0 = Tangent to Surface
  - 1 = Normal to Surface
  - 2 = Tapered to Vector
  - 3 = Perpendicular to Vector
  - 4 = Sweep
- `Length` (System.Double): Distance at which to create the surface; valid for Tangent to Surface, Tapered to Vector, Perpendicular to Vector, and Sweep types only
- `FlipPullDir` (System.Boolean): True to flip the pull direction, false to not; valid for Normal to Surface and Tapered to Vector types only
- `FlipDir` (System.Boolean): True to flip the direction, false to not; valid for Perpendicular to Vector type only
- `TrimAndSew` (System.Boolean): True to trim and knit the surface, false to not
- `Angle` (System.Double): Angle for Tapered to Vector type only
- `CoordInput` (System.Boolean): True to enable coordinate input, false if not; for Sweep type only
- `X` (System.Double): x coordinate
- `Y` (System.Double): y coordinate
- `Z` (System.Double): z coordinate
- `BConnectSurface` (System.Boolean): True to remove any connecting surfaces, false to not

## Return Value

Pointer to the IFeature object

## Remarks

If you select an edge with a selection mark of 4, the default face is used. If you select an edge with a selection mark of 6, the alternate face is used.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3

## See Also

- `IRuledSurfaceFeatureData`
- `IModeler.CreateRuledSurface`
- `IModeler.CreateRuledSurfaceFromEdge`
- `IModeler.ICreateRuledSurface`
- `IModeler.ICreateRuledSurfaceFromEdge`
