---
type: method
interface: ITableAnnotation
member: GetColumnType
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.GetColumnType

Obsolete. Superseded by ITableAnnotation::GetColumnType2.

## Signature

```csharp
System.Int32 GetColumnType(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index indicating the column whose type to get

## Return Value

Type of column as defined by swTableColumnTypes_e

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetColumnTitle`
- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetColumnWidth`
- `ITableAnnotation.InsertColumn`
- `ITableAnnotation.MoveColumn`
- `ITableAnnotation.SetColumnTitle`
- `ITableAnnotation.SetColumnType`
- `ITableAnnotation.SetColumnWidth`
- `ITableAnnotation.ColumnCount`
- `ITableAnnotation.ColumnHidden`
- `ITableAnnotation.TotalColumnCount`
- `ITableAnnotation.GetLockColumnWidth`
