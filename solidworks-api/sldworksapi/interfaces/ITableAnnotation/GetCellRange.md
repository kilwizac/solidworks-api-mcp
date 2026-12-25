---
type: method
interface: ITableAnnotation
member: GetCellRange
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.GetCellRange

Gets the selected table cells' row and column index ranges.

## Signature

```csharp
void GetCellRange(ref System.Int32 FirstRow, ref System.Int32 LastRow, ref System.Int32 FirstColumn, ref System.Int32 LastColumn)
```

The help page gives `FirstColumn`, `FirstRow`, `LastColumn` and `LastRow` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `FirstRow` (System.Int32): Index of row of first selected cell
- `LastRow` (System.Int32): Index of row of last selected cell
- `FirstColumn` (System.Int32): Index of column of first selected cell
- `LastColumn` (System.Int32): Index of column of last selected cell

## Remarks

The returned indexes are all 0-based.

If you don't multi-select table cells before you call this method, then the cell row/column index range for the entire table is returned.

Before calling this method, you can select the table cells in the graphics area whose row/column index range you want to get. How you make these selections determines what this method returns.

| Selection | Steps | Cell range returned |
|---|---|---|
| Table cell | Place the cursor on the desired table cell. Click the left-mouse button. | Selected cell |
|  | Hold down the Ctrl key and place the cursor on the desired table cell. Click the left-mouse button. | Selected cell |
| Multiple table cells | Place the cursor on a desired table cell. Click and hold down the left-mouse button. Drag the cursor over the other desired table cells. Release the left-mouse button when the cursor is on the last table cell that you want selected. | All selected cells |
|  | Hold down the Ctrl key and place the cursor on a desired table cell. Click the left-mouse button. Repeat steps 1 and 2 until all desired table cells are selected. | Each selected cell |
| Table column | Place the cursor just above the desired column and click the left-mouse button when the cursor changes to a solid arrow | All selected cells |
| Table row | Place the cursor to just left of the desired row and click the left-mouse button when the cursor changes to a solid arrow | All selected cells |

Run any of the examples in the Example section to better understand the values returned by this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Select Table Cells (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Table_Cells_Example_CSharp.htm)
- [Select Table Cells (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Table_Cells_Example_VBNET.htm)
- [Select Table Cells (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Table_Cells_Example_VB.htm)

## See Also

- `ITableAnnotation.GetCellTextFormat`
- `ITableAnnotation.GetCellUseDocTextFormat`
- `ITableAnnotation.IsCellMerged`
- `ITableAnnotation.IsCellTextEditable`
- `ITableAnnotation.MergeCells`
- `ITableAnnotation.SetCellRange`
- `ITableAnnotation.SetCellTextFormat`
- `ITableAnnotation.CellTextHorizontalJustification`
- `ITableAnnotation.CellTextVerticalJustification`
- `ITableAnnotation.DisplayedText`
