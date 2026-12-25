---
type: method
interface: ISketchSpline
member: AddCurvatureControl
returns: SplineHandle
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchSpline.AddCurvatureControl

Adds a curvature control pointer to this spline.

## Signature

```csharp
SplineHandle AddCurvatureControl(System.Double XPos, System.Double YPos, System.Double ZPos)
```

## Parameters

- `XPos` (System.Double): x coordinate for the pointer
- `YPos` (System.Double): y coordinate for the pointer
- `ZPos` (System.Double): z coordinate for the pointer

## Return Value

Spline handle

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Set Spline Tangency and Curvature Controls (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Spline_Tangency_and_Curvature_Controls_Example_VB.htm)

## See Also

- `ISketchSpline.AddTangencyControl`
- `ISketchSpline.GetSplineHandleCount`
- `ISketchSpline.GetSplineHandles`
- `ISketchSpline.IGetSplineHandles`
- `ISketchSpline.ResetAllHandles`
- `ISketchSpline.ShowCurvatureCombs`
- `ISketchSpline.ShowSplineHandles`
- `ISplineHandle.Curvature`
- `ISplineHandle.CurvatureControlled`
- `ISplineHandle.RadiusOfCurvature`
