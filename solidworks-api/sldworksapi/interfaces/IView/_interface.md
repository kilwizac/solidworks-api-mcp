---
type: interface
interface: IView
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView

Represents drawing views found in a drawing document.

## Remarks

A drawing document can consist of one or more drawing sheets. Each drawing sheet typically contains one or more drawing views. Each drawing view is an oriented snapshot of a particular SOLIDWORKS model and a particular configuration of the model.

The IView object lets you determine the particular model and configuration being viewed and to get information about all the objects in a drawing sheet or drawing view, as well as the drawing view bounds, and transforms.

## Examples

- [Insert Spline in Drawing (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Spline_in_Drawing_Example_CPlusPlus_COM.htm)
- [Set View Display Mode (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_View_Display_Mode_Example_CPlusPlus_COM.htm)
- [Autodimension Selected Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Autodimension_Selected_Drawing_View_Example_VB.htm)
- [Get Base Views (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Base_Views_Example_VB.htm)
- [Get Drawing View Names and Types (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Drawing_View_Names_and_Types_Example_VB.htm)
- [Insert Alternate Position View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Alternate_Position_View_Example_VB.htm)
- [Reposition Drawing Views to Avoid Overlap (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Reposition_Drawing_Views_to_Avoid_Overlap_Example_VB.htm)
- [Get Notes from New or Existing Title Block (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_CSharp.htm)
- [Get Notes from New or Existing Title Block (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VBNET.htm)
- [Get Notes from New or Existing Title Block (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VB.htm)
- [Insert Weldment Cut List Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Cut_List_Table_Example_VB.htm)
- [Insert Weldment Cut List Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Cut_List_Table_Example_VBNET.htm)
- [Insert Weldment Cut List Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Cut_List_Table_Example_CSharp.htm)
- [Insert Weld Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weld_Table_Example_VB.htm)
- [Insert Weld Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weld_Table_Example_VBNET.htm)
- [Insert Weld Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weld_Table_Example_CSharp.htm)
- [Get Break Line Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Break_Line_Data_Example_VB.htm)
- [Get Break Line Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Break_Line_Data_Example_VBNET.htm)
- [Get Break Line Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Break_Line_Data_Example_CSharp.htm)
- [Insert Hole Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Hole_Table_Example_VB.htm)
- [Insert Hole Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Hole_Table_Example_VBNET.htm)
- [Insert Hole Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Hole_Table_Example_CSharp.htm)

## See Also

- `IDrawingDoc`
- `IDrSection`

## Accessors

- `IBreakLine.GetView`
- `IDetailCircle.GetDetailView`
- `IDetailCircle.GetView`
- `IDrawingComponent.View`
- `IDrawingDoc.ActiveDrawingView`
- `IDrawingDoc.IActiveDrawingView`
- `IDrawingDoc.CreateAuxiliaryViewAt2`
- `IDrawingDoc.ICreateAuxiliaryViewAt2`
- `IDrawingDoc.CreateDetailViewAt3`
- `IDrawingDoc.ICreateDetailViewAt3`
- `IDrawingDoc.CreateDrawViewFromModelView3`
- `IDrawingDoc.CreateRelativeView`
- `IDrawingDoc.CreateSectionViewAt4`
- `IDrawingDoc.ICreateSectionViewAt4`
- `IDrawingDoc.CreateUnfoldedViewAt3`
- `IDrawingDoc.CreateViewport3`
- `IDrawingDoc.DropDrawingViewFromPalette`
- `IDrawingDoc.GetFirstView`
- `IDrawingDoc.IGetFirstView`
- `IDrSection.GetSectionView`
- `IDrSection.IGetSectionView`
- `IDrSection.GetView`
- `IDrSection.IGetView`
- `IMacroFeatureData.GetSelections3`
- `IMacroFeatureData.IGetSelections3`
- `IProjectionArrow.GetProjectedView`
- `IProjectionArrow.IGetProjectedView`
- `IProjectionArrow.GetView`
- `IProjectionArrow.IGetView`
- `ISelectData.View`
- `ISelectionMgr.GetSelectedObjectsDrawingView2`
- `ISheet.GetViews`
- `ISilhouetteEdge.GetView`
- `IView.GetBaseView`
- `IView.GetDependentViews`
- `IView.IGetDependentViews`
- `IView.GetNextView`
- `IView.IGetNextView`
- `IView.InsertAlternateView`
- `IView.IGetBaseView`
