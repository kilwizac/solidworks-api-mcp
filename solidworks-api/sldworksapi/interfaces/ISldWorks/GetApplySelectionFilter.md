---
type: method
interface: ISldWorks
member: GetApplySelectionFilter
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, documents, selections, ui]
---

# ISldWorks.GetApplySelectionFilter

Gets the current state of the selection filter.

## Signature

```csharp
System.Boolean GetApplySelectionFilter()
```

## Return Value

True if the selection filter is active, false if not

## Remarks

If the selection filter is active, then the settings found in ISldWorks::GetSelectionFilter and ISldWorks::GetSelectionFilters or ISldWorks::IGetSelectionFilters apply.

| Use... | To... |
|---|---|
| ISldWorks::SetApplySelectionFilter | Activate or deactivate the selection filter |
| ISldWorks::SetSelectionFilter and ISldWorks::SetSelectionFilters or ISldWorks::ISetSelectionFilters | Change the current filters in use |

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Set and Toggle Selection Filters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Clear,_Set,_and_Toggle_Selection_Filters_Example_VB.htm)

## See Also

- `ISldWorks.IGetSelectionFiltersCount`
- `ISldWorks.SetApplySelectionFilter`
