---
type: method
interface: IModelDoc2
member: ShowNamedView2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ShowNamedView2

Shows the specified view.

## Signature

```csharp
void ShowNamedView2(System.String VName, System.Int32 ViewId)
```

## Parameters

- `VName` (System.String): Name of the view to display or an empty string to use ViewId instead
- `ViewId` (System.Int32): ID of the view to display as defined by swStandardViews_e or -1 to use the VName argument instead; if you specify both VName and ViewId, then ViewId takes precedence if the two arguments do not resolve to the same view

## Remarks

To set a named view to the active view in a drawing, the drawing view that contains the named view must be selected.

To orient the selected face to its Normal To view, specify *Normal To for VName and -1 for ViewId.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Component and Mate (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_CPlusPlus_COM.htm)
- [Change to Isometric and Zoom to Fit View Mode (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_to_Isometric_and_Zoom_to_Fit_View_Mode_Example_VB.htm)
- [Create Revolve Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Revolve_Features_Example_VB.htm)
- [Get Sketch Points in Wizard Hole (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_in_Wizard_Hole_Example_VB.htm)
- [Show Named View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Show_Named_View_Example_VB.htm)
- [Add Spring to Motion Study (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spring_to_Motion_Study_Example_CSharp.htm)
- [Add Spring to Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spring_to_Motion_Study_Example_VBNET.htm)
- [Add Spring to Motion Study (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spring_to_Motion_Study_Example_VB.htm)

## See Also

- `IModelDoc2.NameView`
- `IModelDoc2.DeleteNamedView`
- `IModelDocExtension.GetNamedViewRotation`
- `IModelDocExtension.IGetNamedViewRotation`
- `IModelDocExtension.ResetStandardViews`
- `IModelDocExtension.UpdateStandardViews`
