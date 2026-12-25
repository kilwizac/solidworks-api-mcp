---
type: method
interface: ISelectionMgr
member: GetSelectedObject6
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, selections]
---

# ISelectionMgr.GetSelectedObject6

Gets the selected object.

## Signature

```csharp
System.Object GetSelectedObject6(System.Int32 Index, System.Int32 Mark)
```

## Parameters

- `Index` (System.Int32): Index position within the current list of selected items, where Index ranges from 1 to ISelectionMgr::GetSelectedObjectCount2 (see Remarks)
- `Mark` (System.Int32):

  - -1 = All selections regardless of marks

  - 0 = only the selections without marks

  Any other value = Value that was used to mark and select an object

## Return Value

Selected object as defined in swSelectType_e; Nothing or null might be returned if the type is not supported or if nothing is selected

## Remarks

| If... | Then this method returns... |
|---|---|
| Reference surfaces are selected | Reference surface faces instead of the entire reference surface feature. |
| Top-level item is selected in the DimXpertManager tab; Non-top-level items are selected in the DimXpertManager tab; Dimensions are selected | IDimXpertManager object. IFeature object. IDisplayDimension object instead of the IDimension object. |
| ISelectionMgr object obtained from a drawing document | Selected IDrawingComponent object. |
| ISelectionMgr object obtained from a part or assembly document | IComponent2 object. |
| You specify -1 for the Index argument | The Mark argument is ignored and the dynamically highlighted entity is selected if dynamic highlighting is turned on. See also IAssemblyDoc event DynamicHighlightNotify, IDrawingDoc event DynamicHighlightNotify, and IPartDoc event DynamicHighlightNotify. |

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Get Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline_Points_Example_CPlusPlus_COM.htm)
- [Create Imported Surface Body from Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Surface_Body_from_Sketch_Example_CSharp.htm)
- [Access Selections (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Selections_Example_VB.htm)
- [Get and Set Names of Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Names_of_Note_Example_VB.htm)
- [Get Custom Properties for Cut-list Item (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Cut-list_Item_Example_VB.htm)
- [Insert BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_Example_VB.htm)
- [Replace Sketch Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Text_Example_VB.htm)
- [Get Areas of MidSurface Faces (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_Faces_Example_CSharp.htm)
- [Get Areas of MidSurface Faces (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_FAces_Example_VBNET.htm)
- [Get Areas of MidSurface Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_Faces_Example_VB.htm)
- [Get DimXpertManager Info (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpertManager_Info_Example_VB.htm)
- [Get DimXpertManager Info (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpertManager_Info_Example_VBNET.htm)

## See Also

- `ISelectionMgr.GetSelectedObjectLoop2`
- `ISelectionMgr.GetSelectedObjectMark`
- `ISelectionMgr.GetSelectedObjectsComponent3`
- `ISelectionMgr.GetSelectedObjectsDrawingView2`
- `ISelectionMgr.GetSelectedObjectType3`
- `ISelectionMgr.GetSelectionPoint2`
- `ISelectionMgr.GetSelectionPointInSketchSpace2`
- `ISelectionMgr.DeSelect2`
- `ISelectionMgr.IDeSelect2`
- `ISelectionMgr.SetSelectedObjectMark`
- `ISelectionMgr.SetSelectionPoint2`
- `IModelDocExtension.SelectByID2`
- `ISelectionMgr.IGetSelectionPoint2`
- `IFeature.GetNameForSelection`
- `ISelectionMgr.GetSelectByIdSpecification`
- `ISelectionMgr.GetSelectionSpecification`
