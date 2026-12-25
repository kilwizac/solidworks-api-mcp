---
type: method
interface: INote
member: SetTextJustification
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote.SetTextJustification

Sets the text justification of a standard note.

## Signature

```csharp
void SetTextJustification(System.Int32 Justification)
```

## Parameters

- `Justification` (System.Int32): Text justification as defined in swTextJustification_e

## Remarks

To see the changes made to the text, the graphics window must be redrawn. See IModelDoc2::GraphicsRedraw2.

## See Also

- `INote.AddText`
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
- `INote.IGetTextOffsetAtIndex`
- `INote.IGetTextPoint2`
- `INote.IGetTextPositionAtIndex`
- `INote.SetTextAtIndex`
- `INote.SetTextJustificationAtIndex`
- `INote.SetTextOffsetAtIndex`
- `INote.SetText`
- `INote.SetTextPoint`
- `INote.PropertyLinkedText`
- `INote.TextRightToLeft`
- `INote.SetTextVerticalJustification`
- `INote.GetTextVerticalJustification`
