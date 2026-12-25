---
type: property
interface: ITableAnnotation
member: CellTextHorizontalJustification
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
readonly: false
---

# ITableAnnotation.CellTextHorizontalJustification

Gets or sets the horizontal justification for the text in the specified cell.

## Signature

```csharp
System.Int32 CellTextHorizontalJustification(System.Int32 Row, System.Int32 Column) {get; set;}
```

## Parameters

- `Row` (System.Int32): Index of the row in which the cell resides
- `Column` (System.Int32): Index of the column in which the cell resides

## Return Value

Justification as defined by swTextJustification_e

## Remarks

The index for both the rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetCellRange`
- `ITableAnnotation.GetCellTextFormat`
- `ITableAnnotation.GetCellUseDocTextFormat`
- `ITableAnnotation.IsCellMerged`
- `ITableAnnotation.IsCellTextEditable`
- `ITableAnnotation.MergeCells`
- `ITableAnnotation.SetCellRange`
- `ITableAnnotation.SetCellTextFormat`
- `ITableAnnotation.CellTextVerticalJustification`
- `ITableAnnotation.TextHorizontalJustification`
- `ITableAnnotation.TextVerticalJustification`
