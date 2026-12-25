---
type: method
interface: ISketchSpline
member: AddTangencyControl
returns: SplineHandle
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchSpline.AddTangencyControl

Adds a new handle to help control the tangency of this spline.

## Signature

```csharp
SplineHandle AddTangencyControl(System.Double XPos, System.Double YPos, System.Double ZPos)
```

## Parameters

- `XPos` (System.Double): x coordinate of the new handle
- `YPos` (System.Double): y coordinate of the new handle
- `ZPos` (System.Double): z coordinate of the new handle

## Return Value

Spline handle

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Set Spline Tangency and Curvature Controls (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Spline_Tangency_and_Curvature_Controls_Example_VB.htm)

## See Also

- `ISketchSpline.AddCurvatureControl`
- `ISketchSpline.GetSplineHandleCount`
- `ISketchSpline.GetSplineHandles`
- `ISketchSpline.IGetSplineHandles`
- `ISketchSpline.ResetAllHandles`
- `ISketchSpline.ShowSplineHandles`
- `ISplineHandle.TangentDriving`
- `ISplineHandle.TangentMagnitude`
- `ISplineHandle.TangentPolarDirection`
- `ISplineHandle.TangentRadialDirection`
