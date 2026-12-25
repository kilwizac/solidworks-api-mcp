---
type: property
interface: ITableAnnotation
member: DisplayedText2
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
readonly: true
---

# ITableAnnotation.DisplayedText2

Gets the actual text displayed in the specified cell in this table.

## Signature

```csharp
System.String DisplayedText2(System.Int32 Row, System.Int32 Column, System.Boolean IncludeHidden) {get;}
```

## Parameters

- `Row` (System.Int32): Index of the row
- `Column` (System.Int32): Index of the column
- `IncludeHidden` (System.Boolean): True to get the text displayed in the hidden cell, false to not

## Return Value

Actual text displayed in the specified cell

## Remarks

Index for both rows and columns is 0-based.

To get the parameterized string that drives this displayed text, use ITableAnnotation::Text2.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Get Table Annotation and Contents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Table_Annotation_and_Contents_Example_VB.htm)
