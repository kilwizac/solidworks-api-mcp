---
type: interface
interface: ISheet
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings]
---

# ISheet

Allows access to a sheet and objects on the sheet such as BOM tables.

## Remarks

A drawing document can consist of one or more sheets. Each sheet typically contains one or more drawing views. Each drawing view is an oriented snapshot of a particular SOLIDWORKS model and a particular configuration of the model.

## Examples

- [Get Sheet Properties and Insert Object (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sheet_Properties_and_Insert_Object_Example_CPlusPlus_COM.htm)
- [Copy and Paste Drawing Sheet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Drawing_Sheet_Example_CSharp.htm)
- [Copy and Paste Drawing Sheet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Drawing_Sheet_Example_VBNET.htm)
- [Copy and Paste Drawing Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Drawing_Sheet_Example_VB.htm)
- [Get and Set Sheet Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sheet_Properties_Example_VB.htm)
- [Activate Each View on Current Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_Each_View_on_Current_Sheet_Example_VB.htm)
- [Get Notes from New or Existing Title Block (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_CSharp.htm)
- [Get Notes from New or Existing Title Block (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VBNET.htm)
- [Get Notes from New or Existing Title Block (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VB.htm)

## See Also

- `IDrawingDoc`

## Accessors

- `IDrawingDoc.GetCurrentSheet`
- `IDrawingDoc.IGetCurrentSheet`
- `IDrawingDoc.Sheet`
- `IFamilyTableAnnotation.GetSheet`
- `IRevisionTableAnnotation.GetSheet`
- `IView.Sheet`
