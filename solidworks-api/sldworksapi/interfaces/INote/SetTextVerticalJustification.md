---
type: method
interface: INote
member: SetTextVerticalJustification
returns: void
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
---

# INote.SetTextVerticalJustification

Sets the vertical justification of a standard note.

## Signature

```csharp
void SetTextVerticalJustification(System.Int32 Justification)
```

## Parameters

- `Justification` (System.Int32): Vertical justification as defined in swTextAlignmentVertical_e

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Anchor a Note (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_CSharp.htm)
- [Anchor a Note (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_VBNET.htm)
- [Anchor a Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_VB.htm)

## See Also

- `INote.GetTextVerticalJustification`
- `INote.GetText`
- `INote.GetTextAngleAtIndex`
- `INote.GetTextCount`
- `INote.GetTextFontAtIndex`
- `INote.GetTextHeightAtIndex`
- `INote.GetTextInvertAtIndex`
- `INote.GetTextJustification`
- `INote.GetTextLineSpacingAtIndex`
- `INote.GetTextPoint2`
- `INote.GetTextPositionAtIndex`
- `INote.GetTextRefPositionAtIndex`
- `INote.SetText`
- `INote.SetTextJustification`
- `INote.SetTextPoint`
- `INote.PropertyLinkedText`
- `INote.TextRightToLeft`
