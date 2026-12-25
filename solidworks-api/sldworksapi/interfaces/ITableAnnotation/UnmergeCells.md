---
type: method
interface: ITableAnnotation
member: UnmergeCells
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.UnmergeCells

Splits the specified previously merged cell in this table.

## Signature

```csharp
System.Boolean UnmergeCells(System.Int32 Row, System.Int32 Column)
```

## Parameters

- `Row` (System.Int32): Index of the row of the cell
- `Column` (System.Int32): Index of the column of the cell

## Return Value

True if the cell splits successfully, false if not

## Remarks

Index for both rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetSplitInformation`
- `ITableAnnotation.IsCellMerged`
- `ITableAnnotation.Merge`
- `ITableAnnotation.MergeCells`
- `ITableAnnotation.Split`
