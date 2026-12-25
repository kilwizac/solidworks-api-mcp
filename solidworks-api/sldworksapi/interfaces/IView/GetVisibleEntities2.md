---
type: method
interface: IView
member: GetVisibleEntities2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [drawings, ui]
---

# IView.GetVisibleEntities2

Gets the visible entities of the specified type for the specified component in this drawing view.

## Signature

```csharp
System.Object GetVisibleEntities2(Component2 LpViewComponent, System.Int32 EntityType)
```

## Parameters

- `LpViewComponent` (Component2): Component from which to get EntityType
- `EntityType` (System.Int32): Type of entity as defined in swViewEntityType_e

## Return Value

Array of the visible entities of EntityType in LpViewComponent

## Remarks

Visible entities are entities that are not completely obscured by other entities in the view.

The difference between this method and the now obsolete IView::GetVisibleEntities method is that this method supports silhouette edges (EntityType = swViewEntityType_e.swViewEntityType_SilhouetteEdge).

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Visible Components and Entities in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Visible_Components_and_Entities_in_Drawing_View_Example_VB.htm)
- [Get Visible Components and Entities in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Visible_Components_and_Entites_in_a_Drawing_View_Example_VBNET.htm)
- [Get Visible Components and Entities in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Visible_Components_and_Entites_in_a_Drawing_View_Example_CSharp.htm)

## See Also

- `IView.IGetVisibleEntities2`
- `IView.GetVisibleEntityCount2`
- `IView.GetVisibleComponents`
- `IView.GetVisibleComponentCount`
- `IView.IGetVisibleComponents`
- `IView.GetHiddenComponents`
- `IView.EnumHiddenComponents2`
- `IView.GetVisibleDrawingComponents`
