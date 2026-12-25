---
type: method
interface: ITableAnnotation
member: GetLockRowHeight
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
---

# ITableAnnotation.GetLockRowHeight

Gets whether the height of the specified row is locked in this table annotation.

## Signature

```csharp
System.Boolean GetLockRowHeight(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index of the row (see Remarks)

## Return Value

True if the specified row's height is locked, false if not

## Remarks

Call ITableAnnotation::RowCount to get the number of visible rows or ITableAnnotation::TotalRowCount to get the number of visible and hidden rows in this table annotation.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Components in Each BOM Table Row (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_Example_CSharp.htm)
- [Get Components in Each BOM Table Row (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_Example_VBNET.htm)
- [Get Components in Each BOM Table Row (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_VB.htm)

## See Also

- `ITableAnnotation.SetLockRowHeight`
- `ITableAnnotation.DeleteRow`
- `ITableAnnotation.GetRowHeight`
- `ITableAnnotation.GetRowVerticalGap`
- `ITableAnnotation.InsertRow`
- `ITableAnnotation.MoveRow`
- `ITableAnnotation.SetRowHeight`
- `ITableAnnotation.SetRowVerticalGap`
- `ITableAnnotation.RowHidden`
