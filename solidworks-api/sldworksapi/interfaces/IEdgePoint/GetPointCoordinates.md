---
type: method
interface: IEdgePoint
member: GetPointCoordinates
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IEdgePoint.GetPointCoordinates

Gets the coordinates for this midpoint on an edge or an endpoint or midpoint on a reference curve.

## Signature

```csharp
void GetPointCoordinates(out System.Double X, out System.Double Y, out System.Double Z)
```

## Parameters

- `X` (System.Double): x coordinate for this midpoint or endpoint
- `Y` (System.Double): y coordinate for this midpoint or endpoint
- `Z` (System.Double): z coordinate for this midpoint or endpoint

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Create Reference Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_CSharp.htm)
- [Create Reference Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_VBNET.htm)
- [Create Reference Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_VB.htm)
