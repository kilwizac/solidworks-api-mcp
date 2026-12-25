---
type: method
interface: ISketch
member: SetWorkingPlaneOrientation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketch.SetWorkingPlaneOrientation

Sets the orientation for sketching geometry in a 3D sketch. It sets the planar location for new 2D and 3D geometry in a 3D sketch.

## Signature

```csharp
System.Boolean SetWorkingPlaneOrientation(System.Double OriginX, System.Double OriginY, System.Double OriginZ, System.Double XAxisX, System.Double XAxisY, System.Double XAxisZ, System.Double YAxisX, System.Double YAxisY, System.Double YAxisZ, System.Double NormalX, System.Double NormalY, System.Double NormalZ)
```

## Parameters

- `OriginX` (System.Double): x coordinate of the origin of the axis
- `OriginY` (System.Double): y coordinate of the origin of the axis
- `OriginZ` (System.Double): z coordinate of the origin of the axis
- `XAxisX` (System.Double): x coordinate of the x vector direction
- `XAxisY` (System.Double): y coordinate of the x vector direction
- `XAxisZ` (System.Double): z coordinate of the x vector direction
- `YAxisX` (System.Double): x coordinate of the y vector direction
- `YAxisY` (System.Double): y coordinate of the y vector direction
- `YAxisZ` (System.Double): z coordinate of the y vector direction
- `NormalX` (System.Double): x coordinate of the normal to the planar direction
- `NormalY` (System.Double): y coordinate of the normal to the planar direction
- `NormalZ` (System.Double): z coordinate of the normal to the planar direction

## Return Value

True if the orientation is set, false if not

## Remarks

This method sets the planar location for new 2D and 3D geometry in a 3D sketch.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create 3D Sketch Plane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3D_Sketch_Plane_Example_CSharp.htm)
- [Create 3D Sketch Plane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3D_Sketch_Plane_Example_VBNET.htm)
- [Create 3D Sketch Plane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3D_Sketch_Plane_Example_VB.htm)
