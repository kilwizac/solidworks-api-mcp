---
type: interface
interface: IDrawingComponent
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings]
---

# IDrawingComponent

Represents the referenced component in a drawing view.

## Remarks

This object ties the IComponent2 object of the IAssemblyDoc object with the IView object of the IDrawingDoc object. This functionality allows an application to manipulate the drawing-related settings of a referenced component without having to preselect that component.

## Examples

- [Get Components in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VB.htm)
- [Get Components in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VBNET.htm)
- [Get Components in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_CSharp.htm)
- [Select Drawing Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Drawing_Component_Example_CSharp.htm)
- [Select Drawing Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Drawing_Component_Example_VBNET.htm)
- [Select Drawing Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Drawing_Component_Example_VB.htm)

## Accessors

- `IComponent2.GetDrawingComponent`
- `IDrawingComponent.GetChildren`
- `IDrawingComponent.IGetChildren`
- `IEntity.GetDrawingComponent`
- `ISelectionMgr.GetSelectedObjectsComponent4`
- `IView.GetVisibleDrawingComponents`
- `IView.RootDrawingComponent`
