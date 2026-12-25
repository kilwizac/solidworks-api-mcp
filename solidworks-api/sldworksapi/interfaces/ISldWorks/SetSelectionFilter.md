---
type: method
interface: ISldWorks
member: SetSelectionFilter
returns: void
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, documents, selections, ui]
---

# ISldWorks.SetSelectionFilter

Sets the current selection filter values for the specified item type.

## Signature

```csharp
void SetSelectionFilter(System.Int32 SelType, System.Boolean State)
```

## Parameters

- `SelType` (System.Int32): Selection type enable or disable as defined in swSelectType_e
- `State` (System.Boolean): True to enable selection of the specified type, false to disable the end-user's ability to select the item

## Availability

SOLIDWORKS 1999 and later

## See Also

- `ISldWorks.GetApplySelectionFilter`
- `ISldWorks.GetSelectionFilter`
- `ISldWorks.GetSelectionFilters`
- `ISldWorks.IGetSelectionFilters`
- `ISldWorks.IGetSelectionFiltersCount`
- `ISldWorks.ISetSelectionFilters`
- `ISldWorks.SetApplySelectionFilter`
- `ISldWorks.SetSelectionFilters`
