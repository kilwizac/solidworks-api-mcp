---
type: method
interface: IView
member: GetVisibleComponents
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [drawings, ui]
---

# IView.GetVisibleComponents

Gets the visible components in this drawing view.

## Signature

```csharp
System.Object GetVisibleComponents()
```

## Return Value

Visible components in this drawing view

## Remarks

Visible components are components not completely obscured by other components in the view.

NOTE: This method does not retrieve a complete component object. For example, the component returned by this method does not support IComponent2::GetBodies3 (returns null). To retrieve a visible component that fully supports IComponent2 methods and properties, call:
1. IView::GetVisibleDrawingComponents
2. IDrawingComponent::Component

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get All Edges in Visible Component in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Edges_in_Visible_Component_in_Drawing_View_Example_VB.htm)
- [Get All Visible Components in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Visible_Components_in_Drawing_View_Example_VB.htm)
- [Get Visible Components and Entities in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Visible_Components_and_Entities_in_Drawing_View_Example_VB.htm)

## See Also

- `IView.GetVisibleComponentCount`
- `IView.GetVisibleEntities`
- `IView.GetVisibleEntityCount`
- `IView.IGetVisibleComponents`
- `IView.IGetVisibleEntities`
- `IView.GetHiddenComponents`
- `IView.EnumHiddenComponents2`
