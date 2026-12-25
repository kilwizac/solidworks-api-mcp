---
type: method
interface: ITableAnnotation
member: DeleteColumn
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.DeleteColumn

Obsolete. Superseded by ITableAnnotation::DeleteColumn2.

## Signature

```csharp
System.Boolean DeleteColumn(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the column you want to delete

## Return Value

True if column is deleted successfully, false if not

## Remarks

The index for both the rows and columns is 0-based.

This method deletes the entire table if you try to delete the only column in the table.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetColumnTitle`
- `ITableAnnotation.GetColumnType`
- `ITableAnnotation.GetColumnWidth`
- `ITableAnnotation.InsertColumn`
- `ITableAnnotation.MoveColumn`
- `ITableAnnotation.SetColumnTitle`
- `ITableAnnotation.SetColumnType`
- `ITableAnnotation.ColumnCount`
- `ITableAnnotation.ColumnHidden`
- `ITableAnnotation.TotalColumnCount`
- `ITableAnnotation.GetLockColumnWidth`
- `ITableAnnotation.SetLockColumnWidth`
