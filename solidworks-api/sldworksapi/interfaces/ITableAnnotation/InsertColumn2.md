---
type: method
interface: ITableAnnotation
member: InsertColumn2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [dimensions]
---

# ITableAnnotation.InsertColumn2

Inserts a column into this table.

## Signature

```csharp
System.Boolean InsertColumn2(System.Int32 Where, System.Int32 Index, System.String Name, System.Int32 WidthStyle)
```

## Parameters

- `Where` (System.Int32): Where to insert the column as specified in swTableItemInsertPosition_e
- `Index` (System.Int32): Index of the column where to insert the new column
- `Name` (System.String): Column name
- `WidthStyle` (System.Int32): Style of the width of the column as defined in swInsertTableColumnWidthStyle_e

## Return Value

True if column is inserted successfully, false if not

## Remarks

Index:
- is 0-based.
- is valid only if Where is set to swTableItemInsertPosition_e.swTableItemInsertPosition_After or swTableItemInsertPosition_e.swTableItemInsertPosition_Before.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert Column in BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Column_in_BOM_Table_Example_CSharp.htm)
- [Insert Column in BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Column_in_BOM_Table_Example_VBNET.htm)
- [Insert Column in BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Column_in_BOM_Table_Example_VB.htm)

## See Also

- `ITableAnnotation.DeleteColumn`
- `ITableAnnotation.GetColumnTitle`
- `ITableAnnotation.GetColumnType`
- `ITableAnnotation.GetColumnWidth`
- `ITableAnnotation.MoveColumn`
- `ITableAnnotation.SetColumnTitle`
- `ITableAnnotation.SetColumnType`
- `ITableAnnotation.SetColumnWidth`
- `ITableAnnotation.ColumnCount`
- `ITableAnnotation.ColumnHidden`
- `ITableAnnotation.TotalColumnCount`
- `ITableAnnotation.GetLockColumnWidth`
- `ITableAnnotation.SetLockColumnWidth`
