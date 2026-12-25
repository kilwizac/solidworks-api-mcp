---
type: method
interface: IView
member: GetDisplayMode2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.GetDisplayMode2

Gets the current display mode of the view.

## Signature

```csharp
System.Int32 GetDisplayMode2()
```

## Return Value

Current display mode of the drawing view as defined in swDisplayMode_e

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Set View Display Mode (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_View_Display_Mode_Example_CPlusPlus_COM.htm)
- [Change Display Mode to Draft Quality (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Display_Mode_to_Draft_Quality_Example_VB.htm)
- [Get Number of Polylines in Shaded Mode Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Polylines_in_Shaded_Mode_Drawing_View_Example_VB.htm)

## See Also

- `IView.GetDisplayEdgesInShadedMode`
- `IView.GetFacettedHlrDisplay`
- `IView.SetDisplayMode3`
- `IView.UpdateViewDisplayGeometry`
- `IView.SetDisplayTangentEdges2`
- `IView.GetDisplayTangentEdges2`
- `IView.GetUseParentDisplayMode`
