---
type: interface
interface: IModelView
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IModelView

Allows you access to the model view's orientation, translation, and the Microsoft handle to the window.

## Remarks

Events are implemented with delegates in the Microsoft .NET Framework. See the Overview topic for a list of delegates for this interface.

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Get Scale Factor of Each Model View (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CPlusPlus_COM.htm)
- [Get Scale Factor of Each Model View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CSharp.htm)
- [Get Scale Factor of Each Model View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_VBNET.htm)
- [Get Scale Factor of Each Model View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_VB.htm)
- [Create a Callout in a Model View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Model_View_Callouts_Example_CSharp.htm)
- [Create a Callout in a Model View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Model_View_Callouts_Example_VBNET.htm)
- [Create a Callout in a Model View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Model_View_Callouts_Example_VB.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_CSharp.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VBNET.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VB.htm)

## See Also

- `IModelViewManager`
- `IModelWindow`

## Accessors

- `IEnumModelViews.Next`
- `IModelDoc2.ActiveView`
- `IModelDoc2.IActiveView`
- `IModelDoc2.GetFirstModelView`
- `IModelDoc2.IGetFirstModelView`
- `IModelDocExtension.GetModelViews`
- `IModelDocExtension.IGetModelViews`
- `IModelView.GetNext`
- `IModelView.IGetNext`
