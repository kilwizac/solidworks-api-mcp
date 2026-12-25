---
type: method
interface: ISldWorks
member: GetSelectionFilter
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, documents, selections, ui]
---

# ISldWorks.GetSelectionFilter

Gets the current selection filter settings for the specified item type.

## Signature

```csharp
System.Boolean GetSelectionFilter(System.Int32 SelType)
```

## Parameters

- `SelType` (System.Int32): Selection type to verify as defined in swSelelectType_e

## Return Value

True if selection of the specified type is allowed, false if selection of the specified type is disabled

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `ISldWorks.GetApplySelectionFilter`
- `ISldWorks.GetSelectionFilters`
- `ISldWorks.IGetSelectionFilters`
- `ISldWorks.IGetSelectionFiltersCount`
- `ISldWorks.ISetSelectionFilters`
- `ISldWorks.SetSelectionFilter`
- `ISldWorks.SetSelectionFilters`
- `ISldWorks.SetApplySelectionFilter`
