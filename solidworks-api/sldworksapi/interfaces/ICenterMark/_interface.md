---
type: interface
interface: ICenterMark
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# ICenterMark

Allows access to a center mark or center mark set in a drawing view.

## Remarks

Center marks are now annotations. Previously, center marks were features.

Use ICenterMark::GetAnnotation to access the IAnnotation APIs. If you use ISelectionMgr::GetSelectedObject6 or ISelectionMgr::GetSelectedObjectType3 to retrieve center marks, then these values are returned:
- swSelCENTERMARKSSYMS = 100 for the center marks that are annotations
- swSelCENTERMARKS = 28 for the center marks that are features

Both methods retrieve the ICenterMark object.

| To... | Use... |
|---|---|
| Traverse center marks that are annotations | IView::GetFirstAnnotation3, IAnnotation::GetNext3 or IView::GetFirstCenterMark, and ICenterMark::GetNext |
| Retrieve center marks that are features | IView::GetCenterMarkCount2 and IView::GetCenterMarks |

Center marks are displayed using the document's default display attribute settings. If you want the setting to be local to this symbol, then set the ICenterMark::UseDocDisplaySettings property to false and modify the ICenterMark::ShowLines, ICenterMark::Size, and ICenterMark::CenterLineFont properties as needed.

A center mark set is a linear or circular pattern.

## Examples

- [Select All Center Marks (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_CSharp.htm)
- [Select All Center Marks (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_VBNET.htm)
- [Select All Center Marks (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_VB.htm)
- [Get and Set Center Mark Set (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Center_Marks_Set_Example_CSharp.htm)
- [Get and Set Center Mark Set (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Center_Marks_Set_Example_VBNET.htm)
- [Get and Set Center Mark Set (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Center_Marks_Set_Example_VBA.htm)

## See Also

- `IView.AutoInsertCenterMarks`

## Accessors

- `ICenterMark.GetNext`
- `IDrawingDoc.InsertCenterMark3`
- `IView.GetCenterMarks`
- `IView.IGetCenterMarks`
- `IView.GetFirstCenterMark`
