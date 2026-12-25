---
type: property
interface: ITableAnnotation
member: DisplayedText
returns: System.String
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [dimensions]
readonly: true
---

# ITableAnnotation.DisplayedText

Obsolete. Superseded by ITableAnnotation::DisplayedText2.

## Signature

```csharp
System.String DisplayedText(System.Int32 Row, System.Int32 Column) {get;}
```

## Parameters

- `Row` (System.Int32): Index of the row
- `Column` (System.Int32): Index of the column

## Return Value

Text displayed in the specified cell

## Remarks

Index for both rows and columns is 0-based.

To get the string that drives the text displayed in the specified cell, use ITableAnnotation::Text.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetCellTextFormat`
- `ITableAnnotation.GetCellUseDocTextFormat`
- `ITableAnnotation.IsCellMerged`
- `ITableAnnotation.IsCellTextEditable`
- `ITableAnnotation.MergeCells`
- `ITableAnnotation.SetCellRange`
- `ITableAnnotation.SetCellTextFormat`
- `ITableAnnotation.SetTextFormat`
- `ITableAnnotation.CellTextHorizontalJustification`
- `ITableAnnotation.CellTextVerticalJustification`
