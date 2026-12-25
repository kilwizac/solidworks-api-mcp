---
type: method
interface: ISketchManager
member: CreateCenterLine
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreateCenterLine

Creates a center line between the specified points.

## Signature

```csharp
SketchSegment CreateCenterLine(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2)
```

## Parameters

- `X1` (System.Double): X coordinate of first end point, in meters
- `Y1` (System.Double): Y coordinate of first end point, in meters
- `Z1` (System.Double): Z coordinate of first end point, in meters
- `X2` (System.Double): X coordinate of second end point, in meters
- `Y2` (System.Double): Y coordinate of second end point, in meters
- `Z2` (System.Double): Z coordinate of second end point, in meters

## Return Value

Sketch segment for the center line

## Remarks

You can also create centerline construction geometry using ISketchManager::CreateLine and ISketchSegment::ConstructionGeometry.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create 3D Sketch Plane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3D_Sketch_Plane_Example_CSharp.htm)
- [Create 3D Sketch Plane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3D_Sketch_Plane_Example_VBNET.htm)
- [Create 3D Sketch Plane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3D_Sketch_Plane_Example_VB.htm)
