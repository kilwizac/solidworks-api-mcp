---
type: method
interface: ITableAnnotation
member: IsCellMerged
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.IsCellMerged

Gets whether the specified cell is merged with other cells.

## Signature

```csharp
System.Boolean IsCellMerged(System.Int32 Row, System.Int32 Column, ref System.Int32 WithRow, ref System.Int32 WithColumn)
```

The help page gives `WithColumn` and `WithRow` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Row` (System.Int32): Index of the row of the first cell to see if it's merged
- `Column` (System.Int32): Index of the column of the first cell to see if it's merged
- `WithRow` (System.Int32): Index of the row of the second cell with which the first cell is merged
- `WithColumn` (System.Int32): Index of the column of the second cell with which the first cell is merged

## Return Value

True if this cell is merged with other cells, false if not

## Remarks

The index for both rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetCellRange`
- `ITableAnnotation.GetCellTextFormat`
- `ITableAnnotation.GetCellUseDocTextFormat`
- `ITableAnnotation.IsCellTextEditable`
- `ITableAnnotation.Merge`
- `ITableAnnotation.MergeCells`
- `ITableAnnotation.SetCellRange`
- `ITableAnnotation.SetCellTextFormat`
- `ITableAnnotation.UnmergeCells`
- `ITableAnnotation.CellTextHorizontalJustification`
- `ITableAnnotation.CellTextVerticalJustification`
- `ITableAnnotation.DisplayedText`
