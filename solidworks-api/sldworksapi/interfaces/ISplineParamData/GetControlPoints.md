---
type: method
interface: ISplineParamData
member: GetControlPoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
---

# ISplineParamData.GetControlPoints

Gets the coordinates of all of the control points of the spline.

## Signature

```csharp
System.Boolean GetControlPoints(out System.Object ControlPoints)
```

## Parameters

- `ControlPoints` (System.Object): One-dimensional array of doubles (see Remarks)

## Return Value

True if successful, false if not

## Remarks

Control points determine the shape of a spline or curve. Starting with a set of control points, all other points of a spline can be calculated. A given point on the spline is calculated using the polynomial basis functions of its nearest control points. The knot vector determines which control point basis functions are in force for calculating each point along a curve.

The size of the ControlPoints array is based on the curve dimension:
- if dimension = 2, then each control point has 2 doubles (x, y)
- if dimension = 3, then each control point has 3 doubles (x, y, z)
- if dimension = 4, and the curve is closed or periodic, then each control point has 4 doubles (x, y, z, w), where w = weight
- if dimension = 4, and the curve is open or non-periodic, then each control point has 4 doubles (w*x, w*y, w*z, w), where w = weight

Size of ControlPoints array = control points count * dimension

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get BCurve Spline Points (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BCurve_Spline_Points_Example_CSharp.htm)
- [Get BCurve Spline Points (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BCurve_Spline_Points_Example_VBNET.htm)
- [Get BCurve Spline Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BCurve_Spline_Points_Example_VB.htm)
- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)

## See Also

- `ISplineParamData.IGetControlPoints`
- `ISplineParamData.SetControlPoints`
