---
type: method
interface: IParagraphs
member: GetTextSegmentText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.GetTextSegmentText

Gets the text of the specified text segment in the current paragraph.

## Signature

```csharp
System.String GetTextSegmentText(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index of text segment whose text to get

## Return Value

Text of text segment

## Remarks

Paragraphs contain one or more text segments. Each text segment has a different format.

Before calling this method, set the current paragraph using IParagraphs::CurrentParagraph.

To populate Index, call IParagraphs::GetTextSegmentCount.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

See the IParagraphs examples.

## See Also

- `IParagraphs.GetTextSegmentFormat`
