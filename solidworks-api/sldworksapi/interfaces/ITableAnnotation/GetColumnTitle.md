---
type: method
interface: ITableAnnotation
member: GetColumnTitle
returns: System.String
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.GetColumnTitle

Obsolete. Superseded by ITableAnnotation::GetColumnTitle2.

## Signature

```csharp
System.String GetColumnTitle(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index indicating the column

## Return Value

Column title

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetColumnType`
- `ITableAnnotation.GetColumnWidth`
- `ITableAnnotation.InsertColumn`
- `ITableAnnotation.MoveColumn`
- `ITableAnnotation.ColumnCount`
- `ITableAnnotation.ColumnHidden`
- `ITableAnnotation.TotalColumnCount`
- `ITableAnnotation.GetLockColumnWidth`
- `ITableAnnotation.SetLockColumnWidth`
