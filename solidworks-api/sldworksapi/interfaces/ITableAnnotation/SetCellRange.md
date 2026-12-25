---
type: method
interface: ITableAnnotation
member: SetCellRange
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.SetCellRange

Sets the current range of cells.

## Signature

```csharp
void SetCellRange(System.Int32 FirstRow, System.Int32 LastRow, System.Int32 FirstColumn, System.Int32 LastColumn)
```

## Parameters

- `FirstRow` (System.Int32): First row in the range
- `LastRow` (System.Int32): Last row in the range
- `FirstColumn` (System.Int32): First column in the range
- `LastColumn` (System.Int32): Last column in the range

## Remarks

The index for both rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetCellRange`
- `ITableAnnotation.GetCellTextFormat`
- `ITableAnnotation.GetCellUseDocTextFormat`
- `ITableAnnotation.IsCellMerged`
- `ITableAnnotation.IsCellTextEditable`
- `ITableAnnotation.MergeCells`
- `ITableAnnotation.SetCellTextFormat`
- `ITableAnnotation.UnmergeCells`
- `ITableAnnotation.CellTextHorizontalJustification`
- `ITableAnnotation.CellTextVerticalJustification`
- `ITableAnnotation.DisplayedText`
