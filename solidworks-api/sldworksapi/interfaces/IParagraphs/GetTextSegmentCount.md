---
type: method
interface: IParagraphs
member: GetTextSegmentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.GetTextSegmentCount

Gets the number of text segments in the current paragraph.

## Signature

```csharp
System.Int32 GetTextSegmentCount()
```

## Return Value

Number of text segments

## Remarks

Paragraphs contain one or more text segments. Each text segment has a different format.

Before calling this method, set the current paragraph using IParagraphs::CurrentParagraph.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

See the IParagraphs examples.

## See Also

- `IParagraphs.GetTextSegmentFormat`
- `IParagraphs.GetTextSegmentText`
- `IParagraphs.SetTextSegmentFormat`
