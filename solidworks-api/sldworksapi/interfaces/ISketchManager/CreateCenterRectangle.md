---
type: method
interface: ISketchManager
member: CreateCenterRectangle
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketchManager.CreateCenterRectangle

Creates a center rectangle.

## Signature

```csharp
System.Object CreateCenterRectangle(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2)
```

## Parameters

- `X1` (System.Double): X coordinate for point 1
- `Y1` (System.Double): Y coordinate for point 1
- `Z1` (System.Double): Z coordinate for point 1
- `X2` (System.Double): X coordinate for point 2
- `Y2` (System.Double): Y coordinate for point 2
- `Z2` (System.Double): Z coordinate for point 2

## Return Value

Array of sketch segments that represent the edges and diagonals created for this center rectangle

## See Also

- `ISketchManager.Create3PointCenterRectangle`
- `ISketchManager.Create3PointCornerRectangle`
