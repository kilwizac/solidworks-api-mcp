---
type: method
interface: INote
member: SetTextPoint
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote.SetTextPoint

Relocates the note origin to the specified location.

## Signature

```csharp
void SetTextPoint(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): x coordinate of text reference point
- `Y` (System.Double): y coordinate of text reference point
- `Z` (System.Double): z coordinate of text reference point

## Remarks

The note origin is located in the upper-left corner of the bounding rectangle of the note.

## See Also

- `INote.AddText`
- `INote.BeginSketchEdit`
- `INote.EndSketchEdit`
- `INote.GetCompoundTextAtIndex`
- `INote.GetCompoundTextCount`
- `INote.GetExtent`
- `INote.GetExtentAtIndex`
- `INote.GetSketch`
- `INote.GetText`
- `INote.GetTextAngleAtIndex`
- `INote.GetTextAtIndex`
- `INote.GetTextCount`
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
- `INote.IGetExtent`
- `INote.IGetExtentAtIndex`
- `INote.IGetSketch`
- `INote.IGetTextOffsetAtIndex`
- `INote.IGetTextPoint2`
- `INote.IGetTextPositionAtIndex`
- `INote.SetText`
- `INote.SetTextAtIndex`
- `INote.SetTextJustification`
- `INote.SetTextJustificationAtIndex`
- `INote.SetTextOffsetAtIndex`
- `INote.PropertyLinkedText`
- `INote.TextRightToLeft`
- `INote.GetTextVerticalJustification`
- `INote.SetTextVerticalJustification`
