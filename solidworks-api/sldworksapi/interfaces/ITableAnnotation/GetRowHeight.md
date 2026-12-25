---
type: method
interface: ITableAnnotation
member: GetRowHeight
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.GetRowHeight

Gets the height of the specified row of this table.

## Signature

```csharp
System.Double GetRowHeight(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of row for which to get the height

## Return Value

Height of the specified row, in system units

## Remarks

The index for both rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Components in Each BOM Table Row (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_Example_CSharp.htm)
- [Get Components in Each BOM Table Row (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_Example_VBNET.htm)
- [Get Components in Each BOM Table Row (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_VB.htm)

## See Also

- `ITableAnnotation.DeleteRow`
- `ITableAnnotation.GetRowVerticalGap`
- `ITableAnnotation.InsertRow`
- `ITableAnnotation.MoveRow`
- `ITableAnnotation.SetRowHeight`
- `ITableAnnotation.SetRowVerticalGap`
- `ITableAnnotation.TotalRowCount`
- `ITableAnnotation.RowCount`
- `ITableAnnotation.RowHidden`
- `ITableAnnotation.GetLockRowHeight`
- `ITableAnnotation.SetLockRowHeight`
