---
type: method
interface: ISketchSpline
member: SetEquationParameters2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [sketches]
---

# ISketchSpline.SetEquationParameters2

Sets an equation-driven curve's parameters.

## Signature

```csharp
System.Boolean SetEquationParameters2(System.String XExpression, System.String YExpression, System.String ZExpression, System.Double RangeStart, System.Double RangeEnd, System.Boolean IsAngleRange, System.Double RotationAngle, System.Double XOffset, System.Double YOffset, System.Boolean LockStart, System.Boolean LockEnd)
```

## Parameters

- `XExpression` (System.String): Equation for x
- `YExpression` (System.String): Equation for y
- `ZExpression` (System.String): Equation for z
- `RangeStart` (System.Double): Start value of x
- `RangeEnd` (System.Double): End value of x
- `IsAngleRange` (System.Boolean): True if the range and x value represent an angle (in radians), false if not
- `RotationAngle` (System.Double): Rotation angle (in radians) for the curve
- `XOffset` (System.Double): Offset in x for f(x), where x = 0
- `YOffset` (System.Double): Offset in y for f(x), where x = 0
- `LockStart` (System.Boolean): True to lock the start point (RangeStart) of the curve, false to not
- `LockEnd` (System.Boolean): True to lock the end point (RangeEnd) of the curve, false to not

## Return Value

True if the equation-driven curve's parameters are set, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `ISketchSpline.GetEquationParameters2`
- `ISketchManager.CreateEquationSpline2`
