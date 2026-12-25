---
type: method
interface: IView
member: IGetDependentViews
returns: View
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [drawings, ui]
---

# IView.IGetDependentViews

Gets either all, or only the specified, dependent views in this view.

## Signature

```csharp
View IGetDependentViews(System.Boolean AllViews, System.Int32 SpecificViewType, System.Int32 DependentViewCount)
```

## Parameters

- `AllViews` (System.Boolean): True to get all of the dependent views in this view, false to get only the SpecificViewType views in this view
- `SpecificViewType` (System.Int32): Type of dependent view as defined in swDrawingViewTypes_e
- `DependentViewCount` (System.Int32): Number of dependent views

## Return Value

Array of dependent views

## Remarks

Call IView::GetDependentViewCount before calling this method to get the value of DependentViewCount.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IView.GetDependentViews`
