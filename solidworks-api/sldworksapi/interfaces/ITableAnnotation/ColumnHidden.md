---
type: property
interface: ITableAnnotation
member: ColumnHidden
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [dimensions]
readonly: false
---

# ITableAnnotation.ColumnHidden

Hides or shows the specified column in this table annotation.

## Signature

```csharp
System.Boolean ColumnHidden(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): Index of column to show or hide

## Return Value

True to hide the specified column, false to show it

## Remarks

The index for both the rows and columns is 0-based.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Hide or Show First Column in Hole Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_or_Show_First_Column_in_Hole_Table_Example_VBNET.htm)
- [Hide or Show First Column in Hole Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_or_Show_First_Column_in_Hole_Table_Example_VB.htm)
- [Hide or Show First Column in Hole Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_or_Show_First_Column_in_Hole_Table_Example_CSharp.htm)

## See Also

- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetColumnTitle`
- `ITableAnnotation.GetColumnType`
- `ITableAnnotation.GetColumnWidth`
- `ITableAnnotation.InsertColumn`
- `ITableAnnotation.MoveColumn`
- `ITableAnnotation.SetColumnTitle`
- `ITableAnnotation.SetColumnType`
- `ITableAnnotation.SetColumnWidth`
- `ITableAnnotation.ColumnCount`
- `ITableAnnotation.TotalColumnCount`
- `ITableAnnotation.GetLockColumnWidth`
- `ITableAnnotation.SetLockColumnWidth`
