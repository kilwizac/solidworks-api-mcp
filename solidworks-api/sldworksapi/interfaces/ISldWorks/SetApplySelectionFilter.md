---
type: method
interface: ISldWorks
member: SetApplySelectionFilter
returns: void
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, documents, selections, ui]
---

# ISldWorks.SetApplySelectionFilter

Sets the current state of the selection filter.

## Signature

```csharp
void SetApplySelectionFilter(System.Boolean State)
```

## Parameters

- `State` (System.Boolean): True to activate the selection filter, false to not

## Remarks

If the selection filter is active, then the settings found in ISldWorks::GetSelectionFilter and ISldWorks::GetSelectionFilters or ISldworks::IGetSelectionFilters apply.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `ISldWorks.SetSelectionFilter`
- `ISldWorks.SetSelectionFilters`
- `ISldWorks.ISetSelectionFilters`
- `ISldWorks.IGetSelectionFiltersCount`
- `ISldWorks.GetApplySelectionFilter`
