---
type: method
interface: ISelectData
member: GetCellRange
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, selections]
---

# ISelectData.GetCellRange

Gets the specified range of table cells for this selection.

## Signature

```csharp
void GetCellRange(ref System.Int32 FirstRow, ref System.Int32 LastRow, ref System.Int32 FirstColumn, ref System.Int32 LastColumn)
```

The help page gives `FirstColumn`, `FirstRow`, `LastColumn` and `LastRow` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `FirstRow` (System.Int32): 0-based row number at the beginning of the selection range
- `LastRow` (System.Int32): 0-based row number at the end of the selection range
- `FirstColumn` (System.Int32): 0-based column number at the beginning of the selection range
- `LastColumn` (System.Int32): 0-based column number at the end of the selection range

## Remarks

The range of table cells are only used for a selection made in a table. For all other types of selections, these values are ignored.

By default, the value for FirstRow, LastRow, FirstColumn, and LastColumn is -1, which indicates that the entire table is selected.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISelectData.SetCellRange`
