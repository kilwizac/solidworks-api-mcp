---
type: method
interface: ISelectData
member: SetCellRange
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, selections]
---

# ISelectData.SetCellRange

Sets the specified range of table cells for this selection.

## Signature

```csharp
void SetCellRange(System.Int32 FirstRow, System.Int32 LastRow, System.Int32 FirstColumn, System.Int32 LastColumn)
```

## Parameters

- `FirstRow` (System.Int32): 0-based row number at the beginning of the selection range
- `LastRow` (System.Int32): 0-based row number at the end of the selection range
- `FirstColumn` (System.Int32): 0-based row column at the beginning of the selection range
- `LastColumn` (System.Int32): 0-based row column at the end of the selection range

## Remarks

The range of table cells are only used for a selection made in a table. For all other types of selections, these values are ignored.

By default, the value for FirstRow, LastRow, FirstColumn, and LastColumn is -1, which indicates that the entire table is selected.

| To select an entire... | Set... |
|---|---|
| Row | FirstColumn and LastColumn to value values; FirstRow LastRow to -1 |
| Column | FirstRow and LastRow to valid values; FirstColumn and LastColumn to -1 |

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISelectData.GetCellRange`
