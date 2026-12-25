---
type: method
interface: ITableAnnotation
member: GetLockColumnWidth
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
---

# ITableAnnotation.GetLockColumnWidth

Gets whether the width of the specified column is locked in this table annotation.

## Signature

```csharp
System.Boolean GetLockColumnWidth(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index of the column (see Remarks)

## Return Value

True if the specified column's width is locked, false if not

## Remarks

Call ITableAnnotation::ColumnCount to get the number of visible columns or ITableAnnotation::TotalColumnCount to get the number of visible and hidden columns in this table annotation.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## See Also

- `ITableAnnotation.SetLockColumnWidth`
- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetColumnType`
- `ITableAnnotation.GetColumnWidth`
- `ITableAnnotation.InsertColumn2`
- `ITableAnnotation.MoveColumn`
- `ITableAnnotation.SetColumnTitle`
- `ITableAnnotation.SetColumnType`
- `ITableAnnotation.SetColumnWidth`
- `ITableAnnotation.ColumnHidden`
