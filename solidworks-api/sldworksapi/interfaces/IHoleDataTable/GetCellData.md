---
type: method
interface: IHoleDataTable
member: GetCellData
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [documents]
---

# IHoleDataTable.GetCellData

Gets data from the specified table cell of this Hole Wizard fastener table.

## Signature

```csharp
System.Boolean GetCellData(System.String ColumnName, System.Int32 RowIndex, out System.String CellData)
```

## Parameters

- `ColumnName` (System.String): Column name (see Remarks)
- `RowIndex` (System.Int32): 0-based row index
- `CellData` (System.String): Cell data

## Return Value

True if cell data successfully retrieved, false if not

## Remarks

To set:
- ColumnName, use IHoleDataTable::GetColumnNames.
- RowIndex, use IHoleDataTable::GetRowCount.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IHoleDataTable](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IHoleDataTable.html)
