---
type: method
interface: ISketchSpline
member: ModifyControlPoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [sketches]
---

# ISketchSpline.ModifyControlPoint

Specifies new coordinates for the specified control point of this sketch spline.

## Signature

```csharp
System.Boolean ModifyControlPoint(System.Int32 Index, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Index` (System.Int32): 1-based index of the control point to modify
- `X` (System.Double): X coordinate
- `Y` (System.Double): Y coordinate
- `Z` (System.Double): Z coordinate

## Return Value

True if control point successfully modified, false if not

## Remarks

Before calling this method, call ISplineParamData::GetControlPoints and ISplineParamData::ControlPointsCount to help specify Index and the new coordinates.

After calling this method, you must call IModelDoc2::ForceRebuild3 to update the sketch.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Edit Spline (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Spline_Example_VB.htm)

## See Also

- `ISketchSpline.ModifyKnot`
- `ISplineParamData.SetControlPoints`
