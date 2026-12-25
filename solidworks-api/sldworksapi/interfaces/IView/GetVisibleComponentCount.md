---
type: method
interface: IView
member: GetVisibleComponentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [drawings, ui]
---

# IView.GetVisibleComponentCount

Gets the number of visible components in this drawing view.

## Signature

```csharp
System.Int32 GetVisibleComponentCount()
```

## Return Value

Number of visible components

## Remarks

Visible components are components not completely obscured by other components in the view.

Call this method before calling IView::IGetVisibleComponents to get the size of the array for that method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Visible Components and Entities in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Visible_Components_and_Entities_in_Drawing_View_Example_VB.htm)

## See Also

- `IView.EnumHiddenComponents2`
- `IView.GetVisibleComponents`
- `IView.GetVisibleEntities`
- `IView.GetVisibleEntityCount`
- `IView.IGetVisibleEntities`
- `IView.GetHiddenComponents`
