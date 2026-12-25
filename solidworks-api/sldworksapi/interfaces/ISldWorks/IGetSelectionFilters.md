---
type: method
interface: ISldWorks
member: IGetSelectionFilters
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, documents, selections, ui]
---

# ISldWorks.IGetSelectionFilters

Gets all active selection filters.

## Signature

```csharp
System.Int32 IGetSelectionFilters()
```

## Return Value

- in-process, unmanaged C++: Ponter ot an array of long values representing the swSelectType_e enumeration
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

| To determine... | Call... |
|---|---|
| Size of the array to pass | ISldWorks::IGetSelectionFiltersCount |
| If the selection filter is active or not | ISldWorks::GetApplySelectionFilter |

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `ISldWorks.GetSelectionFilter`
- `ISldWorks.GetSelectionFilters`
- `ISldWorks.SetSelectionFilters`
- `ISldWorks.SetSelectionFilter`
- `ISldWorks.ISetSelectionFilters`
- `ISldWorks.SetApplySelectionFilter`
