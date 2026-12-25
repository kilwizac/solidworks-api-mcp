---
type: method
interface: ISketchManager
member: CreateParabola
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreateParabola

Creates a parabola in the active sketch.

## Signature

```csharp
SketchSegment CreateParabola(System.Double XFocus, System.Double YFocus, System.Double ZFocus, System.Double XApex, System.Double YApex, System.Double ZApex, System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2)
```

## Parameters

- `XFocus` (System.Double): X coordinate for the focus
- `YFocus` (System.Double): Y coordinate for the focus
- `ZFocus` (System.Double): Z coordinate for the focus
- `XApex` (System.Double): X coordinate for the apex
- `YApex` (System.Double): Y coordinate for the apex
- `ZApex` (System.Double): Z coordinate for the apex
- `X1` (System.Double): X coordinate for the start point
- `Y1` (System.Double): Y coordinate for the start point
- `Z1` (System.Double): Z coordinate for the start point
- `X2` (System.Double): X coordinate for the end point
- `Y2` (System.Double): Y coordinate for the end point
- `Z2` (System.Double): Z coordinate for the end point

## Return Value

Sketch segment for the parabola

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Parabola (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Parabola_Example_VB.htm)
- [Create Parabola (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Parabola_Example_VBNET.htm)
- [Create Parabola (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Parabola_Example_CSharp.htm)

## See Also

- `ISketchManager.CreateConic`
