---
type: method
interface: IView
member: IGetVisibleEntities
returns: Entity
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [drawings, ui]
---

# IView.IGetVisibleEntities

Obsolete. Superseded by IView::IGetVisibleEntities2.

## Signature

```csharp
Entity IGetVisibleEntities(Component2 LpViewComponent, System.Int32 EntityType, System.Int32 ViewEntityCount)
```

## Parameters

- `LpViewComponent` (Component2): Component from which to get EntityType
- `EntityType` (System.Int32): Type of entity as defined in swViewEntityType_e
- `ViewEntityCount` (System.Int32): Number of specified visible entities

## Return Value

Array of the specified visible entities

## Remarks

Visible entities are only those entities not completely obscured by other entities in the view.

Call IView::GetVisibleEntityCount before calling this method to get the value of ViewEntityCount.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IView.GetVisibleEntities`
- `IView.GetVisibleComponentCount`
- `IView.GetVisibleComponents`
- `IView.EnumHiddenComponents2`
- `IView.GetHiddenComponents`
- `IView.IGetVisibleComponents`
