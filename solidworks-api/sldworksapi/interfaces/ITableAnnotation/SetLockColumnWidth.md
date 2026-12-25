---
type: method
interface: ITableAnnotation
member: SetLockColumnWidth
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
---

# ITableAnnotation.SetLockColumnWidth

Sets whether to lock the width of the specified column in this table annotation.

## Signature

```csharp
System.Boolean SetLockColumnWidth(System.Int32 Index, System.Boolean LockColumnWidth)
```

## Parameters

- `Index` (System.Int32): 0-based index of the column (see Remarks)
- `LockColumnWidth` (System.Boolean): True to lock this column's width, false to not

## Return Value

True if setting whether to lock the width of the specified column is successful, false if not

## Remarks

Call ITableAnnotation::ColumnCount to get the number of visible columns or ITableAnnotation::TotalColumnCount to get the number of visible and hidden columns in this table annotation.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## See Also

- `ITableAnnotation.GetLockColumnWidth`
- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetColumnTitle`
- `ITableAnnotation.GetColumnType`
- `ITableAnnotation.GetColumnWidth`
- `ITableAnnotation.InsertColumn2`
- `ITableAnnotation.MoveColumn`
- `ITableAnnotation.SetColumnTitle`
- `ITableAnnotation.SetColumnType`
- `ITableAnnotation.SetColumnWidth`
- `ITableAnnotation.ColumnHidden`
