---
type: method
interface: ISldWorks
member: IGetSelectionFiltersCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, documents, selections, ui]
---

# ISldWorks.IGetSelectionFiltersCount

Gets the number of active selection filters.

## Signature

```csharp
System.Int32 IGetSelectionFiltersCount()
```

## Return Value

Number of all active selection filters

## Remarks

Call this method before calling ISldWorks::IGetSelectionFilters to determine the size of the array to pass that to that method.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `ISldWorks.GetSelectionFilter`
- `ISldWorks.GetSelectionFilters`
- `ISldWorks.ISetSelectionFilters`
- `ISldWorks.SetSelectionFilter`
- `ISldWorks.SetSelectionFilters`
- `ISldWorks.GetApplySelectionFilter`
- `ISldWorks.SetApplySelectionFilter`
