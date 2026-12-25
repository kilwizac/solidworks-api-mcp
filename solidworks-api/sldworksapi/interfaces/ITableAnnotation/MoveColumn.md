---
type: method
interface: ITableAnnotation
member: MoveColumn
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.MoveColumn

Moves a column in this table annotation.

## Signature

```csharp
System.Boolean MoveColumn(System.Int32 Source, System.Int32 Where, System.Int32 Destination)
```

## Parameters

- `Source` (System.Int32): Index of column to move
- `Where` (System.Int32): Position where to move Source relative to Destination as defined by swTableItemInsertPosition_e
- `Destination` (System.Int32): Index of column where to move Source

## Return Value

True if a column is moved, false if not

## Remarks

The index for both rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetColumnTitle`
- `ITableAnnotation.GetColumnType`
- `ITableAnnotation.GetColumnWidth`
- `ITableAnnotation.InsertColumn`
- `ITableAnnotation.SetColumnTitle`
- `ITableAnnotation.SetColumnType`
- `ITableAnnotation.SetColumnWidth`
- `ITableAnnotation.ColumnCount`
- `ITableAnnotation.ColumnHidden`
- `ITableAnnotation.TotalColumnCount`
- `ITableAnnotation.GetLockColumnWidth`
- `ITableAnnotation.SetLockColumnWidth`
