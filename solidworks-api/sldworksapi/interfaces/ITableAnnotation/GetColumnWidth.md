---
type: method
interface: ITableAnnotation
member: GetColumnWidth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.GetColumnWidth

Gets the width of the specified column of this table annotation.

## Signature

```csharp
System.Double GetColumnWidth(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of column for which to get the width

## Return Value

Width of the specified column, in system units

## Remarks

The index for both rows and columns is 0-based.

To set the column width, use ITableAnnotation::SetColumnWidth.

To get or set the row height, use ITableAnnotation::GetRowHeight and ITableAnnotation::SetRowHeight.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetColumnTitle`
- `ITableAnnotation.GetColumnType`
- `ITableAnnotation.InsertColumn`
- `ITableAnnotation.MoveColumn`
- `ITableAnnotation.SetColumnTitle`
- `ITableAnnotation.SetColumnType`
- `ITableAnnotation.ColumnCount`
- `ITableAnnotation.ColumnHidden`
- `ITableAnnotation.TotalColumnCount`
- `ITableAnnotation.GetLockColumnWidth`
- `ITableAnnotation.SetLockColumnWidth`
