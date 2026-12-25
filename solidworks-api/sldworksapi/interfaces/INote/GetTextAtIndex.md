---
type: method
interface: INote
member: GetTextAtIndex
returns: System.String
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote.GetTextAtIndex

Gets the specified text in this note.

## Signature

```csharp
System.String GetTextAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index position of the text; index begins at 1

## Return Value

Text string

## Remarks

Before calling this method, call with INote::GetTextCount.

## Examples

- [Change Note Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Note_Text_Example_VB.htm)

## See Also

- `INote.AddText`
- `INote.GetText`
- `INote.GetTextAngleAtIndex`
- `INote.GetTextFontAtIndex`
- `INote.GetTextHeightAtIndex`
- `INote.GetTextInvertAtIndex`
- `INote.GetTextJustification`
- `INote.GetTextJustificationAtIndex`
- `INote.GetTextLineSpacingAtIndex`
- `INote.GetTextOffsetAtIndex`
- `INote.GetTextPoint2`
- `INote.GetTextPositionAtIndex`
- `INote.GetTextRefPositionAtIndex`
- `INote.IGetTextOffsetAtIndex`
- `INote.IGetTextPoint2`
- `INote.IGetTextPositionAtIndex`
- `INote.SetText`
- `INote.SetTextAtIndex`
- `INote.SetTextJustification`
- `INote.SetTextJustificationAtIndex`
- `INote.SetTextOffsetAtIndex`
- `INote.SetTextPoint`
- `INote.PropertyLinkedText`
- `INote.TextRightToLeft`
- `INote.SetTextVerticalJustification`
- `INote.GetTextVerticalJustification`
