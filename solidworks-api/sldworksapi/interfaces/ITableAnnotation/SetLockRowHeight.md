---
type: method
interface: ITableAnnotation
member: SetLockRowHeight
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
---

# ITableAnnotation.SetLockRowHeight

Sets whether to lock the height of the specified row in this table annotation.

## Signature

```csharp
System.Boolean SetLockRowHeight(System.Int32 Index, System.Boolean LockRowHeight)
```

## Parameters

- `Index` (System.Int32): 0-based index of the row (see Remarks)
- `LockRowHeight` (System.Boolean): True to lock this row's height, false to not

## Return Value

True if setting whether to lock the height of the specified row is successful, false if not

## Remarks

Call ITableAnnotation::RowCount to get the number of visible rows or ITableAnnotation::TotalRowCount to get the number of visible and hidden rows in this table annotation.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## See Also

- `ITableAnnotation.GetLockRowHeight`
- `ITableAnnotation.DeleteRow`
- `ITableAnnotation.GetRowHeight`
- `ITableAnnotation.GetRowVerticalGap`
- `ITableAnnotation.InsertRow`
- `ITableAnnotation.MoveRow`
- `ITableAnnotation.SetRowHeight`
- `ITableAnnotation.SetRowVerticalGap`
- `ITableAnnotation.RowHidden`
