---
type: method
interface: ISketchManager
member: CreateEquationSpline2
returns: SketchSpline
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [sketches]
---

# ISketchManager.CreateEquationSpline2

Creates an equation-driven 2D explicit or parametric curve or a 3D parametric curve.

## Signature

```csharp
SketchSpline CreateEquationSpline2(System.String XExpression, System.String YExpression, System.String ZExpression, System.String RangeStart, System.String RangeEnd, System.Boolean IsAngleRange, System.Double RotationAngle, System.Double XOffset, System.Double YOffset, System.Boolean LockStart, System.Boolean LockEnd)
```

## Parameters

- `XExpression` (System.String): For a parametric curve, equation for x in terms of t; for an explicit curve, an empty string (see Remarks)
- `YExpression` (System.String): For a parametric curve, equation for y in terms of t; for an explicit curve, equation for y in terms of x (see Remarks)
- `ZExpression` (System.String): Equation for z in terms of t (see Remarks)
- `RangeStart` (System.String): Start value for x, if explicit; start value for t, if parametric (see Remarks)
- `RangeEnd` (System.String): End value for x, if explicit; start value for t, if parametric (see Remarks)
- `IsAngleRange` (System.Boolean): True if the range and x value represent an angle (in radians), false if not (see Remarks)
- `RotationAngle` (System.Double): Rotation angle (in radians) for the curve (see Remarks)
- `XOffset` (System.Double): Translation in the x direction of the curve (see Remarks)
- `YOffset` (System.Double): Translation in the y direction of the curve (see Remarks)
- `LockStart` (System.Boolean): True to lock the start point (RangeStart) of the curve, false to not
- `LockEnd` (System.Boolean): True to lock the end point (RangeEnd) of the curve, false to not

## Return Value

Equation-driven curve

## Remarks

XExpression

If you want:
- an explicit curve (only in 2D) of the form y=f(x), then this input should be "".
- a parametric curve given in terms of the parameter t, then this input is the value of x given in terms of the parameter. For example:
  x=sin(t)

YExpression

If you want:
- an explicit curve (only in 2D) of the form y=f(x), then this input should be a function in terms of x to use to compute the value of y. For example:
  y=exp(x)
- a parametric curve given in terms of the parameter t, then this input is the value of y given in terms of the parameter. For example:
  y=cos(t)

ZExpression

For 3D parametric curves, this input is the value of z given in terms of parameter t. For example:

z = t

RangeStart and RangeEnd

Strings so that you can input dimension names or pi; for example, "10* width_dimension1" or "-pi/2".

XOffset, YOffset, IsAngleRange, and RotationAngle

In general, these parameters are not needed. They are for legacy support only. There are no equivalent 3D variables for positioning in 3D.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Create Equation-driven Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_CSharp.htm)
- [Create Equation-driven Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VBNET.htm)
- [Create Equation-driven Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VB.htm)

## See Also

- `ISketchSpline.GetEquationParameters2`
- `ISketchSpline.SetEquationParameters2`
