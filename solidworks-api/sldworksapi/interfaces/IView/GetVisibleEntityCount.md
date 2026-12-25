---
type: method
interface: IView
member: GetVisibleEntityCount
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [drawings, ui]
---

# IView.GetVisibleEntityCount

Obsolete. Superseded by IView::GetVisibleEntityCount2.

## Signature

```csharp
System.Int32 GetVisibleEntityCount(Component2 LpViewComponent, System.Int32 EntityType)
```

## Parameters

- `LpViewComponent` (Component2): Component from which to get the visible EntityType
- `EntityType` (System.Int32): Type of entity as defined in swViewEntityType_e

## Return Value

Number of specified entities in LpViewComponent

## Remarks

Visible entities are only those entities not completely obscured by other entities in the view.

Call this method before calling IView::IGetVisibleEntities to get the size of the array for that method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IView.GetVisibleEntities`
- `IView.GetVisibleComponentCount`
- `IView.GetVisibleComponents`
- `IView.IGetVisibleComponents`
- `IView.GetHiddenComponents`
- `IView.EnumHiddenComponents2`
