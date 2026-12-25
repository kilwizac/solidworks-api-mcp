---
type: method
interface: ITableAnnotation
member: SetCellTextOrientation
returns: void
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# ITableAnnotation.SetCellTextOrientation

Sets the text orientation in the specified table cell.

## Signature

```csharp
void SetCellTextOrientation(System.Int32 Row, System.Int32 Column, System.Boolean IncludeHidden, System.Boolean AllCells, System.Int32 Orientation)
```

## Parameters

- `Row` (System.Int32): 0-based index of row; valid only if AllCells is set to false
- `Column` (System.Int32): 0-based index of column; valid only if AllCells is set to false
- `IncludeHidden` (System.Boolean): True to include hidden rows and columns in the Row and Column indexes, false to not
- `AllCells` (System.Boolean): True for all cells, false if not; if false, set Row and Column
- `Orientation` (System.Int32): Text orientation as defined in swTableCellOrientation_e (see Remarks)

## Remarks

You can set Orientation to any member of swTableCellOrientation_e except swTableCellOrientation_Varies.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## See Also

- `ITableAnnotation.GetCellTextOrientation`
