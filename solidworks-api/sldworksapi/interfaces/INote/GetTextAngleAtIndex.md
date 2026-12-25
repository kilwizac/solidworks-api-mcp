---
type: method
interface: INote
member: GetTextAngleAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote.GetTextAngleAtIndex

Gets the text angle for the specified piece of text in this note.

## Signature

```csharp
System.Double GetTextAngleAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the desired piece of text where the index begins at 1

## Return Value

Text angle for the specified piece of text in radians; angle is measured CCW from the X axis

## Remarks

Before using this method, use INote::GetTextCount. To set the specified text's angle, use IAnnotation::SetTextFormat or IAnnotation::ISetTextFormat.

## See Also

- `INote.AddText`
- `INote.GetText`
- `INote.GetTextAtIndex`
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
- `INote.GetTextVerticalJustification`
- `INote.SetTextVerticalJustification`
