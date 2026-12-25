---
type: method
interface: ISplineParamData
member: SetKnotPoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
---

# ISplineParamData.SetKnotPoints

Sets the knot vector for a spline.

## Signature

```csharp
System.Boolean SetKnotPoints(System.Object KnotPoints)
```

## Parameters

- `KnotPoints` (System.Object): Array of doubles between 0 and 1, inclusive

## Return Value

True if successful, false if not

## Remarks

Together with control points knots determine the shape and smoothness of a spline. The knot vector divides the parametric space into intervals or knot spans. These intervals may be uniform or non-uniform. Each interval governs a different control point.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)

## See Also

- `ISplineParamData.GetKnotPoints`
- `ISplineParamData.IGetKnotPoints`
- `ISplineParamData.KnotPointsCount`
- `ISketchSpline.ModifyKnot`
