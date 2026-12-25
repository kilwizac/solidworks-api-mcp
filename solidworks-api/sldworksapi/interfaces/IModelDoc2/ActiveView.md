---
type: property
interface: IModelDoc2
member: ActiveView
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
readonly: false
---

# IModelDoc2.ActiveView

Gets the current active model view in read-only mode.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Object ActiveView {get; set;}
```

## Return Value

Current active model view in this document

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Change Wrap Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Wrap_Feature_Face_Example_VB.htm)
- [Get Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Example_VB.htm)
- [Set Model Display (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Model_Display_Mode_Example_VB.htm)
- [Create Hidden Undo Object (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multiple_Undo_Command_Example_VB.htm)
- [Create Hidden Undo Object (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multiple_Undo_Command_Example_VBNET.htm)
- [Create Hidden Undo Object (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multiple_Undo_Command_Example_CSharp.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_CSharp.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VBNET.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VB.htm)

## See Also

- `IModelDoc2.IActiveView`
- `IModelDoc2.EnumModelViews`
- `IModelDoc2.GetFirstModelView`
- `IModelDoc2.IGetFirstModelView`
- `IModelView.GetNext`
- `IModelView.IGetNext`
