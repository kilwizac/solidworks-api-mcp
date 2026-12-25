---
type: property
interface: ITableAnnotation
member: RowHidden
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
readonly: false
---

# ITableAnnotation.RowHidden

Gets or sets whether the specified row is hidden in this table.

## Signature

```csharp
System.Boolean RowHidden(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): Index of row

## Return Value

True if hidden, false if not

## Remarks

The index for both the rows and columns is 0-based.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Hide and Show Row (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_and_Show_Row_Example_VB.htm)
- [Insert General Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Table_Example_VB.htm)

## See Also

- `ITableAnnotation.TotalRowCount`
- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetLockRowHeight`
- `ITableAnnotation.GetRowHeight`
- `ITableAnnotation.GetRowVerticalGap`
- `ITableAnnotation.InsertRow`
- `ITableAnnotation.MoveRow`
- `ITableAnnotation.SetLockRowHeight`
- `ITableAnnotation.SetRowHeight`
- `ITableAnnotation.SetRowVerticalGap`
- `ITableAnnotation.RowCount`
