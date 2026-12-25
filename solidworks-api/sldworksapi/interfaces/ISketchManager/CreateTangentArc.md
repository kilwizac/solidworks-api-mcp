---
type: method
interface: ISketchManager
member: CreateTangentArc
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreateTangentArc

Creates a tangent arc.

## Signature

```csharp
SketchSegment CreateTangentArc(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2, System.Int32 ArcType)
```

## Parameters

- `X1` (System.Double): X coordinate of start point in meters
- `Y1` (System.Double): Y coordinate of start point in meters
- `Z1` (System.Double): Z coordinate of start point in meters
- `X2` (System.Double): X coordinate of end point in meters
- `Y2` (System.Double): Y coordinate of end point in meters
- `Z2` (System.Double): Z coordinate of end point in meters
- `ArcType` (System.Int32): Type of tangent arc as defined in swTangentArcTypes_e

## Return Value

Sketch segment of the tangent arc

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Tangent Arc (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Tangent_Arc_Example_VB.htm)
- [Create Tangent Arc (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Tangent_Arc_Example_VBNET.htm)
- [Create Tangent Arc (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Tangent_Arc_Example_CSharp.htm)
