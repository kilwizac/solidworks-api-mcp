---
type: method
interface: ITableAnnotation
member: InsertRow
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.InsertRow

Inserts a row into this table.

## Signature

```csharp
System.Boolean InsertRow(System.Int32 Where, System.Int32 Index)
```

## Parameters

- `Where` (System.Int32): Where to insert the new row as defined in swTableItemInsertPosition_e
- `Index` (System.Int32): Index of row where to insert new row (see Remarks)

## Remarks

Index:
- is 0-based.
- is valid only if Where is set to swTableItemInsertPosition_e.swTableItemInsertPosition_After or swTableItemInsertPosition_e.swTableItemInsertPosition_Before.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Sort Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_VB.htm)
- [Sort Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_VBNET.htm)
- [Sort Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_CSharp.htm)

## See Also

- `ITableAnnotation.DeleteRow`
- `ITableAnnotation.GetRowHeight`
- `ITableAnnotation.GetRowVerticalGap`
- `ITableAnnotation.MoveRow`
- `ITableAnnotation.SetRowHeight`
- `ITableAnnotation.SetRowVerticalGap`
- `ITableAnnotation.RowCount`
- `ITableAnnotation.TotalRowCount`
- `ITableAnnotation.GetLockRowHeight`
- `ITableAnnotation.SetLockRowHeight`
- `ITableAnnotation.RowHidden`
