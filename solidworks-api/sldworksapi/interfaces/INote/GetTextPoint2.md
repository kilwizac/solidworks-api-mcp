---
type: method
interface: INote
member: GetTextPoint2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
---

# INote.GetTextPoint2

Gets the note's text reference point (i.e., note origin).

## Signature

```csharp
System.Object GetTextPoint2()
```

## Return Value

Array of 3 doubles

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
