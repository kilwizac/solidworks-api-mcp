---
type: method
interface: ISketchManager
member: CreatePolygon
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreatePolygon

Creates a polygon in the active sketch.

## Signature

```csharp
System.Object CreatePolygon(System.Double XC, System.Double YC, System.Double Zc, System.Double Xp, System.Double Yp, System.Double Zp, System.Int32 Sides, System.Boolean Inscribed)
```

## Parameters

- `XC` (System.Double): X coordinate for the center
- `YC` (System.Double): Y coordinate for the center
- `Zc` (System.Double): Z coordinate for the center
- `Xp` (System.Double): X coordinate of a vertex
- `Yp` (System.Double): Y coordinate of a vertex
- `Zp` (System.Double): Z coordinate of a vertex
- `Sides` (System.Int32): Number of sides in the polygon
- `Inscribed` (System.Boolean): True to show an inscribed construction circle, false to show a circumscribed construction circle

## Return Value

Array of sketch segments in the polygon

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Polygon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Polygon_Example_VB.htm)
- [Create Polygon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Polygon_Example_VBNET.htm)
- [Create Polygon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Polygon_Example_CSharp.htm)
