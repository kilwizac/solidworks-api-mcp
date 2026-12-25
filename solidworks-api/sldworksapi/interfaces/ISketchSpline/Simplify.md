---
type: method
interface: ISketchSpline
member: Simplify
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchSpline.Simplify

Reduces the number of points in a spline to increase system performance in models with complex spline curves.

## Signature

```csharp
void Simplify(System.Double ToleranceIn)
```

## Parameters

- `ToleranceIn` (System.Double): Smoothing factor, in meters, to use to simplify sketch

## Remarks

The sketch must be in edit mode and a spline must be preselected.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Equation-driven Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VB.htm)
- [Create Equation-driven Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VBNET.htm)
- [Create Equation-driven Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_CSharp.htm)
