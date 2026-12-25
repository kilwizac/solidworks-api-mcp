---
type: method
interface: ISldWorks
member: SetSelectionFilters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, documents, selections, ui]
---

# ISldWorks.SetSelectionFilters

Sets the status for multiple selection filters.

## Signature

```csharp
void SetSelectionFilters(System.Object SelType, System.Boolean State)
```

## Parameters

- `SelType` (System.Object): Array of long values representing the swSelectType_e
- `State` (System.Boolean): True to activate the selection filters, false to not

## Remarks

The state is applied to all elements in the SelType array. To determine if the selection filter is active, use ISldWorks::GetApplySelectionFilter.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Set and Toggle Selection Filters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Clear,_Set,_and_Toggle_Selection_Filters_Example_VB.htm)

## See Also

- `ISldWorks.GetSelectionFilter`
- `ISldWorks.GetSelectionFilters`
- `ISldWorks.IGetSelectionFilters`
- `ISldWorks.IGetSelectionFiltersCount`
- `ISldWorks.ISetSelectionFilters`
- `ISldWorks.SetApplySelectionFilter`
- `ISldWorks.SetSelectionFilter`
