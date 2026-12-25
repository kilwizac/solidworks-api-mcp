---
type: method
interface: ISketchSpline
member: ResetAllHandles
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchSpline.ResetAllHandles

Resets all handles to their initial state.

## Signature

```csharp
void ResetAllHandles()
```

## Return Value

Use SplineHandle::Reset to reset one handle to its initial state.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Set Spline Tangency and Curvature Controls (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Spline_Tangency_and_Curvature_Controls_Example_VB.htm)

## See Also

- `ISketchSpline.GetSplineHandleCount`
- `ISketchSpline.GetSplineHandles`
- `ISketchSpline.IGetSplineHandles`
- `ISketchSpline.ShowSplineHandles`
