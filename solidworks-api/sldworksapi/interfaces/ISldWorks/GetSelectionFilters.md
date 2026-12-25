---
type: method
interface: ISldWorks
member: GetSelectionFilters
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, documents, selections, ui]
---

# ISldWorks.GetSelectionFilters

Gets all active selection filters.

## Signature

```csharp
System.Object GetSelectionFilters()
```

## Return Value

Array of long values representing the swSelectType_e enumeration

## Remarks

To determine if the selection filter is active, call ISldWorks::GetApplySelectionFilter.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Set and Toggle Selection Filters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Clear,_Set,_and_Toggle_Selection_Filters_Example_VB.htm)

## See Also

- `ISldWorks.GetSelectionFilter`
- `ISldWorks.IGetSelectionFilters`
- `ISldWorks.IGetSelectionFiltersCount`
- `ISldWorks.ISetSelectionFilters`
- `ISldWorks.SetSelectionFilter`
- `ISldWorks.SetSelectionFilters`
- `ISldWorks.SetApplySelectionFilter`
