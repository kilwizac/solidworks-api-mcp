---
type: method
interface: ITableAnnotation
member: DeleteRow
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.DeleteRow

Obsolete. Superseded by ITableAnnotation::DeleteRow2.

## Signature

```csharp
System.Boolean DeleteRow(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the row you want to delete

## Return Value

True if the row is deleted successfully, false if not

## Remarks

The index for both the rows and columns is 0-based.

This method deletes the entire table if you try to delete the only row in the table.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetRowHeight`
- `ITableAnnotation.GetRowVerticalGap`
- `ITableAnnotation.InsertRow`
- `ITableAnnotation.MoveRow`
- `ITableAnnotation.SetRowHeight`
- `ITableAnnotation.SetRowVerticalGap`
- `ITableAnnotation.RowCount`
- `ITableAnnotation.TotalRowCount`
- `ITableAnnotation.RowHidden`
- `ITableAnnotation.GetLockRowHeight`
- `ITableAnnotation.SetLockRowHeight`
