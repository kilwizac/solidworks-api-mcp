---
type: method
interface: ISldWorks
member: ISetSelectionFilters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, documents, selections, ui]
---

# ISldWorks.ISetSelectionFilters

Sets the status for multiple selection filters.

## Signature

```csharp
void ISetSelectionFilters(System.Int32 Count, ref System.Int32 SelType, System.Boolean State)
```

## Parameters

- `Count` (System.Int32): Number of values in SelType
- `SelType` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of long values representing the swSelectType_e

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `State` (System.Boolean)

## Remarks

The state is applied to all elements in the SelType array. To determine if the selection filter is active, use ISldWorks::GetApplySelectionFilter.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `ISldWorks.GetSelectionFilter`
- `ISldWorks.GetSelectionFilters`
- `ISldWorks.IGetSelectionFilters`
- `ISldWorks.IGetSelectionFiltersCount`
- `ISldWorks.SetSelectionFilter`
- `ISldWorks.SetSelectionFilters`
- `ISldWorks.SetApplySelectionFilter`
