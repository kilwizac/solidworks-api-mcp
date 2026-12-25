---
type: method
interface: IView
member: IGetVisibleComponents
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [drawings, ui]
---

# IView.IGetVisibleComponents

Gets the visible components in this drawing view.

## Signature

```csharp
Component2 IGetVisibleComponents(System.Int32 ViewComponentCount)
```

## Parameters

- `ViewComponentCount` (System.Int32): Number of visible components

## Return Value

Visible components in this drawing view

## Remarks

Visible components are only those components not completely obscured by other components in the view.

Call IView::GetVisibleComponentCount before calling this method to get the value of ViewComponentCount.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IView.EnumHiddenComponents2`
- `IView.GetHiddenComponents`
- `IView.GetVisibleComponents`
- `IView.GetVisibleEntities`
- `IView.GetVisibleEntityCount`
- `IView.IGetVisibleEntities`
