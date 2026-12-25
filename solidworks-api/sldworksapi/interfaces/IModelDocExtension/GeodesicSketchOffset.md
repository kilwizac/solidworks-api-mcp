---
type: method
interface: IModelDocExtension
member: GeodesicSketchOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [core, sketches, ui]
---

# IModelDocExtension.GeodesicSketchOffset

Creates a geodesic sketch offset along the curvature of a surface.

## Signature

```csharp
System.Boolean GeodesicSketchOffset(System.Double Offset, System.Boolean Reverse, System.Boolean MakeConstruct)
```

## Parameters

- `Offset` (System.Double): Offset distance
- `Reverse` (System.Boolean): True to reverse the offset direction, false to not
- `MakeConstruct` (System.Boolean): True to make sketch construction geometry after offsetting, false to not

## Return Value

True if the sketch offset is created, false if not

## Remarks

To create a Euclidean sketch offset, use IModelDocExtension::SketchOffsetOnSurface.

Before calling this method, call IModelDocExtension::SelectByID2 for each edge to offset and set Append to true and Mark to 1.

After calling this method, call ISketchManager::InsertSketch to rebuild the model with the 3D sketch.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## See Also

- `ISketchManager.SketchOffset2`
- `IModelDoc2.SketchOffsetEdges`
- `IModelDoc2.SketchOffsetEntities2`
