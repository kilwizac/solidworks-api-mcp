---
type: method
interface: ITableAnnotation
member: MoveRow
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.MoveRow

Moves a row in this table either up one row or down one row.

## Signature

```csharp
System.Boolean MoveRow(System.Int32 Source, System.Int32 Where, System.Int32 Destination)
```

## Parameters

- `Source` (System.Int32): Index of row to move
- `Where` (System.Int32): Position where to move Source relative to Destination as defined by swTableItemInsertPosition_e
- `Destination` (System.Int32):

  Index to move the row to when Where argument is swTableItemInsertPosition_Relative.

  Index to move the row relative to when Where argument is swTableItemInsertPosition_Before or swTableItemInsertPosition_After.

  Ignored when Where arugment is swTableItemInsertPosition_First or swTableItemInsertPosition_Last.

## Return Value

True if a row is moved, false if not

## Remarks

The index for both rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.DeleteRow`
- `ITableAnnotation.GetRowHeight`
- `ITableAnnotation.GetRowVerticalGap`
- `ITableAnnotation.InsertRow`
- `ITableAnnotation.SetRowHeight`
- `ITableAnnotation.SetRowVerticalGap`
- `ITableAnnotation.RowCount`
- `ITableAnnotation.TotalRowCount`
- `ITableAnnotation.RowHidden`
- `ITableAnnotation.GetLockRowHeight`
- `ITableAnnotation.SetLockRowHeight`
