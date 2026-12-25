---
type: method
interface: INote
member: IGetTextPoint2
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
---

# INote.IGetTextPoint2

Gets the note's text reference point (i.e., note origin).

## Signature

```csharp
MathPoint IGetTextPoint2()
```

## Return Value

Math point

## Remarks

This is the upper-left corner of the bounding rectangle. It also works when zooming the view in and out.

Format of retval is the following array of 3 doubles:
- return value[0] = x coordinate of text reference point
- return value[1] = y coordinate of text reference point
- return value[2] = z coordinate of text reference point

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
