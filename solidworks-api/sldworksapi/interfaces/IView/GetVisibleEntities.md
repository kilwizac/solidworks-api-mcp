---
type: method
interface: IView
member: GetVisibleEntities
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [drawings, ui]
---

# IView.GetVisibleEntities

Obsolete. Superseded by IView::GetVisibleEntities2.

## Signature

```csharp
System.Object GetVisibleEntities(Component2 LpViewComponent, System.Int32 EntityType)
```

## Parameters

- `LpViewComponent` (Component2): Component from which to get EntityType
- `EntityType` (System.Int32): Type of entity as defined in swViewEntityType_e

## Return Value

Array of the specified visible entities

## Remarks

Visible entities are only those entities not completely obscured by other entities in the view.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IView.GetVisibleEntityCount`
- `IView.IGetVisibleEntities`
- `IView.IGetVisibleComponents`
- `IView.GetVisibleComponents`
- `IView.GetVisibleComponentCount`
- `IView.GetHiddenComponents`
- `IView.EnumHiddenComponents2`
