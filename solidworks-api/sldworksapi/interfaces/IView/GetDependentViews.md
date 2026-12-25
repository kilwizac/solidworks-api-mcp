---
type: method
interface: IView
member: GetDependentViews
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [drawings, ui]
---

# IView.GetDependentViews

Gets either all, or only the specified, dependent views in this view.

## Signature

```csharp
System.Object GetDependentViews(System.Boolean AllViews, System.Int32 SpecificViewType)
```

## Parameters

- `AllViews` (System.Boolean): True to get all of the dependent views in this view, false to get only the SpecificViewType views in this view
- `SpecificViewType` (System.Int32): Type of dependent view as defined in swDrawingViewTypes_e

## Return Value

Array of dependent views

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IView.GetDependentViewCount`
- `IView.IGetDependentViews`
