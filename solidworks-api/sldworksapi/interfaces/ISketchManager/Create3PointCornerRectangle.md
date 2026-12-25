---
type: method
interface: ISketchManager
member: Create3PointCornerRectangle
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.Create3PointCornerRectangle

Creates a 3-point corner rectangle at any angle.

## Signature

```csharp
System.Object Create3PointCornerRectangle(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2, System.Double X3, System.Double Y3, System.Double Z3)
```

## Parameters

- `X1` (System.Double): X coordinate of point 1
- `Y1` (System.Double): Y coordinate of point 1
- `Z1` (System.Double): Z coordinate of point 1
- `X2` (System.Double): X coordinate of point 2
- `Y2` (System.Double): Y coordinate of point 2
- `Z2` (System.Double): Z coordinate of point 2
- `X3` (System.Double): X coordinate of point 3
- `Y3` (System.Double): Y coordinate of point 3
- `Z3` (System.Double): Z coordinate of point 3

## Return Value

Array of sketch segments that represent the edges created for this corner rectangle

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketchManager.Create3PointCenterRectangle`
- `ISketchManager.CreateCenterRectangle`
