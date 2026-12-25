---
type: method
interface: ITableAnnotation
member: MergeCells
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.MergeCells

Merges the cells in the specified range.

## Signature

```csharp
System.Boolean MergeCells(System.Int32 RowStart, System.Int32 ColumnStart, System.Int32 RowEnd, System.Int32 ColumnEnd)
```

## Parameters

- `RowStart` (System.Int32): Index of row at which start the merge
- `ColumnStart` (System.Int32): Index of column at which to start the merge
- `RowEnd` (System.Int32): Index of row at which to end the merge
- `ColumnEnd` (System.Int32): Index of column at which to end the merge

## Return Value

True if the cells in the specified range merge successfully, false if not

## Remarks

The index for both rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetCellRange`
- `ITableAnnotation.IsCellMerged`
- `ITableAnnotation.Merge`
- `ITableAnnotation.UnmergeCells`
- `ITableAnnotation.GetSplitInformation`
- `ITableAnnotation.Split`
