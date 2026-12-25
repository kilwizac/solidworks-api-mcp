---
type: method
interface: ITableAnnotation
member: SetColumnTitle
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.SetColumnTitle

Obsolete. Superseded by ITableAnnotation::SetColumnTitle2.

## Signature

```csharp
System.Boolean SetColumnTitle(System.Int32 Index, System.String Title)
```

## Parameters

- `Index` (System.Int32): Index of the column whose title to set
- `Title` (System.String): Column title

## Return Value

True if title is set, false if not

## Remarks

The index for both rows and columns is 0-based.

False is returned if the table does not have a header enabled. The title cannot be set to empty text.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetColumnTitle`
- `ITableAnnotation.GetColumnType`
- `ITableAnnotation.GetColumnWidth`
- `ITableAnnotation.InsertColumn`
- `ITableAnnotation.MoveColumn`
- `ITableAnnotation.SetColumnType`
- `ITableAnnotation.SetColumnWidth`
- `ITableAnnotation.ColumnCount`
- `ITableAnnotation.ColumnHidden`
- `ITableAnnotation.TotalColumnCount`
- `ITableAnnotation.GetLockColumnWidth`
- `ITableAnnotation.SetLockColumnWidth`
