---
type: method
interface: ITableAnnotation
member: DeleteColumn2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# ITableAnnotation.DeleteColumn2

Deletes the specified column in this table.

## Signature

```csharp
System.Boolean DeleteColumn2(System.Int32 Index, System.Boolean IncludeHidden)
```

## Parameters

- `Index` (System.Int32): Index of the column you want to delete
- `IncludeHidden` (System.Boolean): True to delete the hidden column, false to not

## Return Value

True if column is deleted successfully, false if not

## Remarks

The index for both the rows and columns is 0-based.

This method deletes the entire table if you try to delete the only column in the table.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `ITableAnnotation.InsertColumn2`
- `ITableAnnotation.ColumnCount`
- `ITableAnnotation.ColumnHidden`
- `ITableAnnotation.TotalColumnCount`
