---
type: method
interface: IView
member: GetVisibleEntityCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [drawings, ui]
---

# IView.GetVisibleEntityCount2

Gets the number of visible entities of the specified type for the specified component in this drawing view.

## Signature

```csharp
System.Int32 GetVisibleEntityCount2(Component2 LpViewComponent, System.Int32 EntityType)
```

## Parameters

- `LpViewComponent` (Component2): Component from which to get the visible EntityType
- `EntityType` (System.Int32): Type of entity as defined in swViewEntityType_e

## Return Value

Number of visible entities of EntityType in LpViewComponent

## Remarks

Visible entities are entities that are not completely obscured by other entities in the view.

Call this method to get the size of the array returned by IView::IGetVisibleEntities2.

The difference between this method and the now obsolete IView::GetVisibleEntityCount method is that this method gets the correct number of silhouette edges (EntityType = swViewEntityType_e.swViewEntityType_SilhouetteEdge).

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Hide and Show All Edges in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_and_Show_All_Ediges_in_Drawing_View_Example_CSharp.htm)
- [Hide and Show All Edges in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_and_Show_All_Ediges_in_Drawing_View_Example_VBNET.htm)
- [Hide and Show All Edges in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_and_Show_All_Edges_in_Drawing_View_Example_VB.htm)

## See Also

- `IView.GetVisibleEntities2`
- `IView.GetVisibleComponentCount`
- `IView.GetVisibleComponents`
- `IView.IGetVisibleComponents`
- `IView.GetHiddenComponents`
- `IView.EnumHiddenComponents2`
