---
type: method
interface: ITableAnnotation
member: GetCellTextFormat
returns: TextFormat
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.GetCellTextFormat

Gets the text format for the specified cell in this table.

## Signature

```csharp
TextFormat GetCellTextFormat(System.Int32 Row, System.Int32 Column)
```

## Parameters

- `Row` (System.Int32): Index of the row in which the cell is located
- `Column` (System.Int32): Index of the column in which the cell is located

## Return Value

ITextFormat object

## Remarks

The index for both the rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.GetCellUseDocTextFormat`
- `ITableAnnotation.GetTextFormat`
- `ITableAnnotation.SetCellTextFormat`
- `ITableAnnotation.SetTextFormat`
- `ITableAnnotation.Text`
