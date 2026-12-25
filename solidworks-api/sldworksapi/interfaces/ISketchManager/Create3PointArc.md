---
type: method
interface: ISketchManager
member: Create3PointArc
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.Create3PointArc

Creates a 3-point arc.

## Signature

```csharp
SketchSegment Create3PointArc(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2, System.Double X3, System.Double Y3, System.Double Z3)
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

Sketch segment for the 3-point arc

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create 3-Point Arc (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3_Point_Arc_Example_VB.htm)
- [Create 3-Point Arc (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3_Point_Arc_Example_VBNET.htm)
- [Create 3-Point Arc (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3_Point_Arc_Example_CSharp.htm)

## See Also

- `ISketchManager.CreateArc`
- `ISketchManager.CreateTangentArc`
- `IModelDoc2.CreateArcByCenter`
