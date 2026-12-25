---
type: interface
interface: ISplineHandle
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISplineHandle

Provides access to spline handles.

## Remarks

To enable spline tangency and curvature handles, set ISldWorks::SetUserPreferenceToggle swDisplayAllSplineHandles to True.

NOTE: ISelectionMgr::GetSelectedObjectType3 returns swSelMANIPULATORS for a spline handle.

## Examples

- [Get and Set Spline Handles (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Spline_Handles_Example_VB.htm)
- [Get and Set Spline Handles (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Spline_Handles_Example_VBNET.htm)
- [Get and Set Spline Handles (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Spline_Handles_Example_CSharp.htm)

## See Also

- `ISketchSpline`

## Accessors

- `ISketchSpline.AddCurvatureControl`
- `ISketchSpline.AddTangencyControl`
- `ISketchSpline.GetSplineHandles`
- `ISketchSpline.IGetSplineHandles`
