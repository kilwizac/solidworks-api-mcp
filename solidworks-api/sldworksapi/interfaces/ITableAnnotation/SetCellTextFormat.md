---
type: method
interface: ITableAnnotation
member: SetCellTextFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.SetCellTextFormat

Sets the text format for the text in the specified cell.

## Signature

```csharp
System.Boolean SetCellTextFormat(System.Int32 Row, System.Int32 Column, System.Boolean UseDoc, TextFormat TextFormat)
```

## Parameters

- `Row` (System.Int32): Index of row in which cell resides
- `Column` (System.Int32): Index of column in which cell resides
- `UseDoc` (System.Boolean): True to use the document setting for the text format, false to not
- `TextFormat` (TextFormat): ITextFormat object

## Return Value

True if the text format is set, false if not

## Remarks

The index for both rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetCellRange`
- `ITableAnnotation.GetCellTextFormat`
- `ITableAnnotation.IsCellMerged`
- `ITableAnnotation.IsCellTextEditable`
- `ITableAnnotation.MergeCells`
- `ITableAnnotation.SetCellRange`
- `ITableAnnotation.UnmergeCells`
- `ITableAnnotation.CellTextHorizontalJustification`
- `ITableAnnotation.CellTextVerticalJustification`
- `ITableAnnotation.TextHorizontalJustification`
- `ITableAnnotation.TextVerticalJustification`
