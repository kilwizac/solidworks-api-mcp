---
type: method
interface: IView
member: GetName2
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings, ui]
---

# IView.GetName2

Gets the name of this drawing view displayed in the FeatureManager design tree.

## Signature

```csharp
System.String GetName2()
```

## Return Value

Name of the drawing view

## Remarks

This method does not return unique names for section views. Call IView::GetUniqueName to get the unique name of a section view.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Activate Each View On Current Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_Each_View_on_Current_Sheet_Example_VB.htm)
- [Get Drawing View Names and Types (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Drawing_View_Names_and_Types_Example_VB.htm)
- [Get Polylines Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Polylines_Information_Example_VB.htm)
- [Get Visible Components and Entities in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Visible_Components_and_Entities_in_Drawing_View_Example_VB.htm)
- [List Center Marks in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/List_Center_Marks_in_Drawing_Example_VB.htm)
- [Get the Number of Lines of Flat-pattern Drawing View's Boundary-box Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Lines_Flat-pattern_Drawing_View_Boundary-box_Sketch_Example_CSharp.htm)
- [Get the Number of Lines of Flat-pattern Drawing View's Boundary-box Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Lines_Flat-pattern_Drawing_View_Boundary-box_Sketch_Example_VBNET.htm)
- [Get the Number of Lines of Flat-pattern Drawing View's Boundary-box Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Lines_Flat-pattern_Drawing_View_Boundary-box_Sketch_Example_VB.htm)
- [Get Centerlines in Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Centerlines_in_Drawing_Example_CSharp.htm)
- [Get Centerlines in Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Centerlines_in_Drawing_Example_VBNET.htm)
- [Get Centerlines In Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Centerlines_in_Drawing_Example_VB.htm)

## See Also

- `IView.SetName2`
