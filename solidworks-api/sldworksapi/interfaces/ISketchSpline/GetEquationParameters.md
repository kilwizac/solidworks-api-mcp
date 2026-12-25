---
type: method
interface: ISketchSpline
member: GetEquationParameters
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2009 SP0
categories: [sketches]
---

# ISketchSpline.GetEquationParameters

Obsolete. Superseded by ISketchSpline::GetEquationParameters2.

## Signature

```csharp
System.Boolean GetEquationParameters(out System.String YExpression, out System.Double RangeStart, out System.Double RangeEnd, out System.Boolean IsAngleRange, out System.Double RotationAngle, out System.Double XOffset, out System.Double YOffset, out System.Boolean LockStart, out System.Boolean LockEnd)
```

## Parameters

- `YExpression` (System.String): Equation for y (see Remarks)
- `RangeStart` (System.Double): Start value of x (see Remarks)
- `RangeEnd` (System.Double): End value of x (see Remarks)
- `IsAngleRange` (System.Boolean): True if the range and x value represent an angle (in radians), false if not
- `RotationAngle` (System.Double): Rotation angle (in radians) for the curve
- `XOffset` (System.Double): Offset in x for f(x), where x = 0 (see Remarks)
- `YOffset` (System.Double): Offset in y for f(x), where x = 0 (see Remarks)
- `LockStart` (System.Boolean): True to lock the start point (RangeStart) of the curve, false to not
- `LockEnd` (System.Boolean): True to lock the end point (RangeEnd) of the curve, false to not

## Return Value

True if the equation-driven curve's parameters are returned, false if not

## Remarks

YExpression:

Any function that you can define as a 2D function in the following form:

```
     y-in-the-sketch = f(x-in-the-sketch)
```

will appear as a curve in the sketch. For example:

```
     y = sin(x)
```

RangeStart and RangeEnd

You cannot specify string values for RangeStart and RangeEnd; you must specify double values.

XOffset:

In the equation:

```
    y = sin(x) [x=0 to 2Pi]
```

the start point (0,0) is moved by XOffset in the x direction.

YOffset:

In the equation:

```
    y = sin(x) [x=0 to 2Pi]
```

the start point (0,0) is moved by YOffset in the y direction.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Equation-driven Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_CSharp.htm)
- [Create Equation-driven Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VBNET.htm)
- [Create Equation-driven Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VB.htm)

## See Also

- `ISketchSpline.SetEquationParameters`
- `ISketchManager.CreateEquationSpline`
