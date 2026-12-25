---
type: method
interface: INote
member: GetTextCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote.GetTextCount

Gets the number of text items in this note.

## Signature

```csharp
System.Int32 GetTextCount()
```

## Return Value

Number of text items

## Remarks

After calling this method, call any of the following methods:
- INote::GetTextAtIndex
- INote::GetTextHeightAtIndex
- INote::GetTextPositionAtIndex or INote::IGetTextPositionAtIndex
- INote::GetTextAngleAtIndex
- INote::GetTextRefPositionAtIndex
- INote::GetTextInvertAtIndex
- INote::GetTextFontAtIndex
- INote::GetTextLineSpacingAtIndex

## Examples

- [Change Note Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Note_Text_Example_VB.htm)

## See Also

- `INote.AddText`
- `INote.GetText`
- `INote.GetTextJustification`
- `INote.GetTextJustificationAtIndex`
- `INote.GetTextOffsetAtIndex`
- `INote.GetTextPoint2`
- `INote.IGetTextOffsetAtIndex`
- `INote.IGetTextPoint2`
- `INote.SetText`
- `INote.SetTextAtIndex`
- `INote.SetTextJustification`
- `INote.SetTextJustificationAtIndex`
- `INote.SetTextOffsetAtIndex`
- `INote.SetTextPoint`
- `INote.PropertyLinkedText`
- `INote.TextRightToLeft`
- `INote.GetTextVerticalJustification`
- `INote.SetTextVerticalJustification`
