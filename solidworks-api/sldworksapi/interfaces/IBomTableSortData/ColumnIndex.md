---
type: property
interface: IBomTableSortData
member: ColumnIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [documents]
readonly: false
---

# IBomTableSortData.ColumnIndex

Gets and sets the column index for the specified sort order index.

## Signature

```csharp
System.Int32 ColumnIndex(System.Int32 SortOrderIndex) {get; set;}
```

## Parameters

- `SortOrderIndex` (System.Int32): 0 for primary sort, 1 for secondary sort, 2 for tertiary sort (see Remarks)

## Return Value

0-based column index mapped to the specified SortOrderIndex; specify -1 if the specified SortOrderIndex is not used

## Remarks

BOM tables may be sorted by up to three columns. This property maps one column to a sort order index. Call this property three times to set the sort order indexes of all three columns.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IBomTableSortData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBomTableSortData.html)
