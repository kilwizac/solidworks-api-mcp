---
type: method
interface: INote
member: GetTextLineSpacingAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote.GetTextLineSpacingAtIndex

Gets the line spacing for this note.

## Signature

```csharp
System.Double GetTextLineSpacingAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 1-based index position of the text

## Return Value

Line spacing

## Remarks

Before using this method, use INote::GetTextCount.

To set this the specified text's line spacing, use IAnnotation::SetTextFormat and IAnnotation::ISetTextFormat.

## See Also

- `INote.AddText`
- `INote.GetText`
- `INote.GetTextAngleAtIndex`
- `INote.GetTextAtIndex`
- `INote.GetTextFontAtIndex`
- `INote.GetTextHeightAtIndex`
- `INote.GetTextInvertAtIndex`
- `INote.GetTextJustification`
- `INote.GetTextJustificationAtIndex`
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
- `INote.GetTextVerticalJustification`
- `INote.SetTextVerticalJustification`
