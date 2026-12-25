---
type: property
interface: INote
member: TextRightToLeft
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
readonly: false
---

# INote.TextRightToLeft

Gets or sets whether notes are displayed right to left.

## Signature

```csharp
System.Boolean TextRightToLeft {get; set;}
```

## Return Value

True to display notes right to left, false to display notes left to right

## Remarks

This property only supports systems that have Hebrew as the system language.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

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
- `INote.SetText`
- `INote.SetTextAtIndex`
- `INote.SetTextJustification`
- `INote.SetTextJustificationAtIndex`
- `INote.SetTextOffsetAtIndex`
- `INote.SetTextPoint`
- `INote.PropertyLinkedText`
- `INote.SetTextVerticalJustification`
- `INote.GetTextVerticalJustification`
